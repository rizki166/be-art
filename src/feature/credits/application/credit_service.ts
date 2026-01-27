import {
  BadRequestException,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
// import { CreateTimetablesRequest } from '../domain/model/request/credits_request';
// import { TimetablesResponse } from '../domain/model/response/credits_response';
// import {
//   TimetablesRepository,
//   TIMETABLES_REPOSITORY,
// } from '../domain/repository/credits_repository';
// import {
//   TimetablesRepository
//   ,
// } from '../domain/repository/timetables_repository';
// import { ClassEntity } from '../domain/model/entities/credits_entity';
import { DataSource, LessThan, MoreThan } from 'typeorm';
import {
  CREDITS_REPOSITORY,
  CreditsRepository,
} from '../domain/repository/credits_repository';
import { find } from 'rxjs';
import { CreditsResponse } from '../domain/model/response/credits_response';
import {
  CREDIT_ACTIVITY_REPOSITORY,
  CreditActivityRepository,
} from '../domain/repository/credit_activity_repository';
import { CreditEntity } from '../domain/model/entities/credits_entity';
import { CreditActivityEntity } from '../domain/model/entities/credits_activity';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CreditScheme } from 'src/feature/package/domain/model/entities/package_entity';

@Injectable()
export class CreditService {
  private readonly logger = new Logger(CreditService.name);
  constructor(
    private readonly dataSource: DataSource,
    @Inject(CREDITS_REPOSITORY)
    private readonly CreditsRepository: CreditsRepository,

    @Inject(CREDIT_ACTIVITY_REPOSITORY)
    private readonly CreditActivityRepository: CreditActivityRepository,
  ) {}

  async findAll() {
    const data = await this.CreditsRepository.findAll();

    return {
      status: true,
      message: 'Success get timetables',
      data,
    };
  }

  async findById(id: number): Promise<CreditsResponse | null> {
    return this.CreditsRepository.findById(id);
  }

  async findByUserActive(userId: number, packageId: number) {
    return this.CreditsRepository.findByUserActive(userId, packageId);
  }
  async findAllByUser(userId: number) {
    if (!userId || isNaN(Number(userId))) {
      throw new BadRequestException('User ID not valid');
    }

    return {
      status: true,
      message: 'Success get user historical credits',
      data: await this.CreditsRepository.findAllCreditsByUser(userId),
    };
  }

  // async create(data: Partial<ClassEntity>): Promise<ClassEntity> {
  //   const entity = this.timetablesRepository.create(data);
  //   return await this.timetablesRepository.save(entity);
  // }

  // async removeById(id: number): Promise<void> {
  //   await this.timetablesRepository.removeById(id);
  // }
  // async update(data: ClassEntity, id: number): Promise<ClassEntity | null> {
  //   return this.timetablesRepository.update(data, id);
  // }

  async getActiveCredits(userId: number) {
    if (!userId || isNaN(Number(userId))) {
      throw new BadRequestException('User ID not valid');
    }

    const activeCredits =
      await this.CreditsRepository.findAllCreditsByUser(userId);

    const totalActiveCredits = activeCredits.reduce((total, credit) => {
      if (credit.expired_at && new Date(credit.expired_at) > new Date()) {
        return total + credit.remaining_credit;
      }
      return total;
    }, 0);

    return {
      status: true,
      message: 'Success get total active credits',
      total_active_credits: totalActiveCredits,
    };
  }

  async getAllCreditActivity() {
    return this.CreditActivityRepository.getall();
  }

  async getAllCreditActivityByUserId(userId: number) {
    return this.CreditActivityRepository.getallByUserId(userId);
  }

  @Cron(CronExpression.EVERY_HOUR)
  async handleExpiredCredits() {
    const creditRepo = this.dataSource.getRepository(CreditEntity);
    const activityRepo = this.dataSource.getRepository(CreditActivityEntity);

    const expiredCredits = await creditRepo.find({
      where: {
        expired_at: LessThan(new Date()),
        remaining_credit: MoreThan(0),
      },
      relations: ['user', 'package', 'payment'],
    });

    if (!expiredCredits.length) {
      this.logger.log('No expired credits found');
      return;
    }

    for (const credit of expiredCredits) {
      const expiredAmount = credit.remaining_credit;

      if (expiredAmount <= 0) continue;

      await this.dataSource.transaction(async (manager) => {
        // 1️⃣ update credit
        credit.remaining_credit = 0;
        credit.expired_credit = (credit.expired_credit ?? 0) + expiredAmount;

        await manager.save(CreditEntity, credit);

        // 2️⃣ insert activity (HANYA SEKALI)
        const activity = manager.create(CreditActivityEntity, {
          credit,
          user: credit.user,
          package: credit.package,
          payment: credit.payment,
          activity_type: 'EXPIRED',
          credit_change: -expiredAmount,
        });

        await manager.save(CreditActivityEntity, activity);
      });

      this.logger.log(
        `EXPIRED | user:${credit.user.id} credit:${credit.id} amount:${expiredAmount}`,
      );
    }
  }

  @Cron('0 0 * * *')
  async rechargeUnlimitedCredits() {
    const today = new Date();
    console.log(today);
    const unlimitedCredits =
      await this.CreditsRepository.findUnlimitedActiveCredits();

    for (const credit of unlimitedCredits) {
      if (credit.package.creditScheme !== CreditScheme.UNLIMITED) continue;

      if (credit.remaining_credit >= 1) continue;

      credit.remaining_credit = 1;
      await this.CreditsRepository.save(credit);
    }
  }

  // async getActiveCredits(userId: number) {
  //   if (!userId || isNaN(Number(userId))) {
  //     throw new BadRequestException('User ID not valid');
  //   }

  //   const creditRepo = this.dataSource.getRepository(CreditEntity);

  //   const credits = await creditRepo.find({
  //     where: {
  //       user: { id: userId },
  //     },
  //   });

  //   const totalActiveCredits = credits.reduce((sum, credit) => {
  //     if (
  //       credit.expired_at &&
  //       new Date(credit.expired_at) > new Date()
  //     ) {
  //       return sum + credit.remaining_credit;
  //     }
  //     return sum;
  //   }, 0);

  //   return {
  //     status: true,
  //     message: 'Success get total active credits',
  //     total_active_credits: totalActiveCredits,
  //   };
  // }

  async getUserActivePackages(userId: number) {
    if (!userId || isNaN(Number(userId))) {
      throw new BadRequestException('User ID not valid');
    }

    const credits =
      await this.CreditsRepository.findActiveCreditsByUsers(userId);

    const packagesMap = new Map<number, any>();

    for (const credit of credits) {
      if (!credit.package) continue;

      if (!packagesMap.has(credit.package.id)) {
        packagesMap.set(credit.package.id, credit.package);
      }
    }

    return Array.from(packagesMap.values());
  }
}
