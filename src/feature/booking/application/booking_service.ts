import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ClassEntity } from 'src/feature/timetables/domain/model/entities/timetables_entity';
import {
  TIMETABLES_REPOSITORY,
  TimetablesRepository,
} from 'src/feature/timetables/domain/repository/timetables_repository';
import {
  CREDITS_REPOSITORY,
  CreditsRepository,
} from 'src/feature/credits/domain/repository/credits_repository';
import {
  BOOKING_CLASS_REPOSITORY,
  BookingClassRepository,
} from '../domain/repository/booking_repository';
import { DataSource } from 'typeorm';
import { CreditService } from 'src/feature/credits/application/credit_service';
import { UserEntity } from 'src/feature/auth/domain/model/entities/user_entity';
import { BookingStatus } from '../domain/model/entities/enum';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';
import { BookingClassEntity } from '../domain/model/entities/booking_entity';
import { CreditActivityEntity } from 'src/feature/credits/domain/model/entities/credits_activity';

@Injectable()
export class BookingClassService {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(TIMETABLES_REPOSITORY)
    private readonly classRepo: TimetablesRepository,

    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepo: CreditsRepository,

    @Inject(BOOKING_CLASS_REPOSITORY)
    private readonly bookingRepo: BookingClassRepository,
    private readonly creditService: CreditService,
  ) {}

  async bookClass(userId: number, classId: number) {
    const kelas = await this.classRepo.findById(classId);
    if (!kelas) throw new NotFoundException('Class not found');

    const creditNeed = Number(kelas.credit_required);
    const activeCredits = await this.creditRepo.findActiveCreditsByUser(userId);
    if (activeCredits.length === 0) {
      throw new BadRequestException('User has no active credits');
    }

    const totalActiveCredits = activeCredits.reduce(
      (sum, credit) => sum + credit.remaining_credit,
      0,
    );

    if (totalActiveCredits < creditNeed) {
      throw new BadRequestException('Not enough active credit for this class');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      console.log('Transaction started...');

      const exist = await queryRunner.manager
        .getRepository(BookingClassEntity)
        .findOne({
          where: { user: { id: userId }, class: { id: classId } },
        });
      if (exist) {
        throw new BadRequestException('Already booked');
      }

      const booking = this.bookingRepo.create({
        user: { id: userId } as Partial<UserEntity>,
        class: { id: classId } as Partial<ClassEntity>,
        created_at: new Date(),
        status: BookingStatus.Confirmed,
      });

      const savedBooking = await queryRunner.manager.save(
        BookingClassEntity,
        booking,
      );
      let creditToUse = creditNeed;
      for (const credit of activeCredits) {
        if (creditToUse <= 0) break;

        const creditUsed = Math.min(creditToUse, credit.remaining_credit);
        console.log(`Using ${creditUsed} from credit ID ${credit.id}`);

        await queryRunner.manager
          .getRepository(CreditEntity)
          .update(
            { id: credit.id },
            { remaining_credit: credit.remaining_credit - creditUsed },
          );

        creditToUse -= creditUsed;
      }

      await queryRunner.commitTransaction();
      console.log('Transaction committed successfully!');

      return {
        message: 'Booking success',
        class: kelas,
        booking_status: savedBooking.status,
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      console.log('Releasing query runner...');
      await queryRunner.release();
    }
  }

  async bookViaAdmin(adminUserId: number, userId: number, classId: number) {
    const kelas = await this.classRepo.findById(classId);
    if (!kelas) throw new NotFoundException('Class not found');

    const creditNeed = Number(kelas.credit_required);
    const activeCredits = await this.creditRepo.findActiveCreditsByUser(userId);

    if (activeCredits.length === 0) {
      throw new BadRequestException('User has no active credits');
    }

    const totalActiveCredits = activeCredits.reduce(
      (sum, credit) => sum + credit.remaining_credit,
      0,
    );

    if (totalActiveCredits < creditNeed) {
      throw new BadRequestException('Not enough active credit for this class');
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const exist = await queryRunner.manager
        .getRepository(BookingClassEntity)
        .findOne({
          where: { user: { id: userId }, class: { id: classId } },
        });

      if (exist) {
        throw new BadRequestException('Already booked');
      }

      const booking = this.bookingRepo.create({
        user: { id: userId } as Partial<UserEntity>,
        class: { id: classId } as Partial<ClassEntity>,
        created_at: new Date(),
        status: BookingStatus.Confirmed,
      });

      const savedBooking = await queryRunner.manager.save(
        BookingClassEntity,
        booking,
      );

      let creditToUse = creditNeed;

      for (const credit of activeCredits) {
        if (creditToUse <= 0) break;

        const creditUsed = Math.min(creditToUse, credit.remaining_credit);

        await queryRunner.manager
          .getRepository(CreditEntity)
          .update(
            { id: credit.id },
            { remaining_credit: credit.remaining_credit - creditUsed },
          );

        await queryRunner.manager.getRepository(CreditActivityEntity).save({
          activity_type: 'booking class',
          credit_change: -creditUsed,

          credit: { id: credit.id },
          user: { id: userId },

          booking: { id: savedBooking.id },

          created_at: new Date(),
        });

        creditToUse -= creditUsed;
      }

      await queryRunner.commitTransaction();

      return {
        message: 'Booking success',
        class: kelas,
        booking_status: savedBooking.status,
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async getBookings() {
    return this.bookingRepo.findAll();
  }

  async getBookingId(id: number) {
    return this.bookingRepo.findById(id);
  }
}
