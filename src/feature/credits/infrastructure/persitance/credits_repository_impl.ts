import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, MoreThan, Repository } from 'typeorm';
import { CreditsRepository } from '../../domain/repository/credits_repository';
import { CreditEntity } from '../../domain/model/entities/credits_entity';
import { CreditsResponse } from '../../domain/model/response/credits_response';
import { CreditScheme } from 'src/feature/package/domain/model/entities/package_entity';
// import { CreditsRepository } from './credits.repository';
// import { CreditEntity } from '../model/entities/credits_entity';

export class CreditsRepositoryImpl implements CreditsRepository {
  constructor(
    @InjectRepository(CreditEntity)
    private readonly repo: Repository<CreditEntity>,
  ) {}

  async findAll(): Promise<CreditsResponse[]> {
    const data = await this.repo.find({
      relations: ['user', 'package'],
    });

    return data.map((item) => new CreditsResponse(item));
  }

  async addCreditRefund(
    userId: number,
    creditAmount: number,
    activityType: string,
  ): Promise<CreditEntity> {
    const credit = this.repo.create({
      user_id: userId,
      credit_change: creditAmount,
      remaining_credit: creditAmount,
      // activity_type: activityType,
      // activity_time: new Date(),
    });

    return this.repo.save(credit);
  }
  async findById(id: number): Promise<CreditEntity | null> {
    return await this.repo.findOne({
      where: { id },
      relations: ['user', 'package'],
    });
  }

  create(data: Partial<CreditEntity>): CreditEntity {
    return this.repo.create(data);
  }

  async save(entity: CreditEntity): Promise<CreditEntity> {
    return await this.repo.save(entity);
  }

  async update(
    data: Partial<CreditEntity>,
    id: number,
  ): Promise<CreditEntity | null> {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete({ id });
  }
  async findByUserActive(
    userId: number,
    packageId: number,
  ): Promise<CreditEntity | null> {
    return await this.repo.findOne({
      where: {
        user_id: userId,
        package_id: packageId,
        expired_at: MoreThan(new Date()),
      },
    });
  }

  async findAllCreditsByUser(userId: number): Promise<CreditEntity[]> {
    if (!userId || isNaN(userId)) return [];
    return this.repo.find({
      where: { user_id: userId },
      order: { created_at: 'DESC' },
      relations: ['package', 'payment'],
    });
  }

  // async findActiveCreditsByUser(userId: number): Promise<CreditEntity[]> {
  //   return this.repo.find({
  //     where: {
  //       user_id: userId,
  //       expired_at: MoreThan(new Date()),
  //       remaining_credit: MoreThan(0),
  //     },
  //   });
  // }
  async findActiveCreditsByUser(userId: number): Promise<CreditEntity[]> {
    return this.repo.find({
      where: {
        user_id: userId,
        is_active: true,
        expired_at: MoreThan(new Date()),
      },
      relations: ['package'],
      order: {
        created_at: 'ASC',
      },
    });
  }
  async decreaseCredit(
    creditId: number,
    creditUsed: number,
  ): Promise<CreditEntity> {
    const credit = await this.repo.findOne({
      where: {
        id: creditId,
      },
    });

    if (!credit) {
      throw new Error('Credit not found');
    }

    credit.remaining_credit -= creditUsed;

    return this.repo.save(credit);
  }

  async findActiveCreditsByUsers(userId: number): Promise<CreditEntity[]> {
    return this.repo.find({
      where: {
        user_id: userId,
        expired_at: MoreThan(new Date()),
        remaining_credit: MoreThan(0),
      },
      relations: ['package', 'package.allowedClasses'],
    });
  }

  async findUnlimitedActiveCredits(): Promise<CreditEntity[]> {
    return this.repo
      .createQueryBuilder('credit')
      .leftJoinAndSelect('credit.package', 'package')
      .where('credit.expired_at > :now', { now: new Date() })
      .andWhere('credit.remaining_credit = 0')
      .andWhere('package.creditScheme = :scheme', {
        scheme: CreditScheme.UNLIMITED,
      })
      .getMany();
  }

  async findFirstUnlimitedInactiveByUser(
    userId: number,
  ): Promise<CreditEntity | null> {
    return this.repo.findOne({
      where: {
        user_id: userId,
        is_active: false,
        expired_at: IsNull(),
      },
      relations: ['package'],
    });
  }
  async findFirstInactiveByUser(userId: number): Promise<CreditEntity | null> {
    return this.repo.findOne({
      where: {
        user_id: userId,
        is_active: false,
      },
      order: {
        created_at: 'ASC',
      },
      relations: ['package'],
    });
  }
}
