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
import { DataSource, QueryRunner } from 'typeorm';
// import { CreditService } from 'src/feature/credits/application/credit_service';
import { UserEntity } from 'src/feature/auth/domain/model/entities/user_entity';
import { BookingStatus } from '../domain/model/entities/enum';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';
import { BookingClassEntity } from '../domain/model/entities/booking_entity';
import { CreditActivityEntity } from 'src/feature/credits/domain/model/entities/credits_activity';
import {
  CREDIT_ACTIVITY_REPOSITORY,
  CreditActivityRepository,
} from 'src/feature/credits/domain/repository/credit_activity_repository';
import { CreditService } from 'src/feature/credits/application/credit_service';
import { BookingRescheduleHistoryEntity } from '../domain/model/entities/reschedule_history';
import {
  PACKAGE_REPOSITORY,
  PackageRepository,
} from 'src/feature/package/domain/repository/package_repository';
import { CreditScheme } from 'src/feature/package/domain/model/entities/package_entity';

@Injectable()
export class BookingClassService {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(TIMETABLES_REPOSITORY)
    private readonly classRepo: TimetablesRepository,

    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepo: CreditsRepository,

    @Inject(PACKAGE_REPOSITORY)
    private readonly paclkageRepository: PackageRepository,

    @Inject(CREDIT_ACTIVITY_REPOSITORY)
    private readonly creditActivityRepo: CreditActivityRepository,
    @Inject(BOOKING_CLASS_REPOSITORY)
    private readonly bookingRepo: BookingClassRepository,
    private readonly creditService: CreditService,
  ) {}

  private async handleBookClass(
    queryRunner: QueryRunner,
    userId: number,
    classId: number,
  ) {
    // 1. CEK UNLIMITED PACKAGE YANG BELUM ACTIVE
    const creditUnlimited =
      await this.creditRepo.findFirstUnlimitedInactiveByUser(userId);

    if (creditUnlimited) {
      creditUnlimited.is_active = true;
      creditUnlimited.activated_at = new Date();

      const pkg = await this.paclkageRepository.findById(
        creditUnlimited.package_id,
      );

      const expiredDate = new Date();
      expiredDate.setDate(expiredDate.getDate() + (pkg?.validity || 30));

      creditUnlimited.expired_at = expiredDate;
      creditUnlimited.remaining_credit = 1;

      await this.creditRepo.save(creditUnlimited);
    }

    const kelas = await queryRunner.manager
      .getRepository(ClassEntity)
      .createQueryBuilder('c')
      .setLock('pessimistic_write')
      .where('c.id = :id', { id: classId })
      .getOne();

    if (!kelas) throw new NotFoundException('Class not found');

    if (kelas.remaining_capacity <= 0 || kelas.status === 'FULL') {
      throw new BadRequestException('Class already full');
    }

    const existingBooking = await queryRunner.manager
      .getRepository(BookingClassEntity)
      .findOne({
        where: {
          user: { id: userId },
          class: { id: classId },
        },
      });

    let savedBooking: BookingClassEntity;

    if (existingBooking) {
      if (
        !existingBooking.is_active &&
        existingBooking.status === BookingStatus.CANCELLED
      ) {
        const creditNeed = kelas.credit_required;

        const activeCredits =
          await this.creditRepo.findActiveCreditsByUser(userId);
        if (!activeCredits.length) {
          throw new BadRequestException('No active credit found');
        }

        const totalCredits = activeCredits.reduce(
          (sum, c) => sum + c.remaining_credit,
          0,
        );

        if (totalCredits < creditNeed) {
          throw new BadRequestException('Not enough credit');
        }

        // Reactivate booking lama
        existingBooking.status = BookingStatus.Confirmed;
        existingBooking.is_active = true;
        existingBooking.credit_used = creditNeed;
        existingBooking.updated_at = new Date();
        savedBooking = await queryRunner.manager.save(existingBooking);

        // Update kelas
        kelas.remaining_capacity -= 1;
        if (kelas.remaining_capacity === 0) {
          kelas.status = 'FULL';
        }
        await queryRunner.manager.save(ClassEntity, kelas);

        // Kurangi credit
        let creditToUse = creditNeed;
        for (const credit of activeCredits) {
          if (creditToUse <= 0) break;

          const used = Math.min(credit.remaining_credit, creditToUse);

          await queryRunner.manager.update(
            CreditEntity,
            { id: credit.id },
            { remaining_credit: credit.remaining_credit - used },
          );

          await queryRunner.manager.save(CreditActivityEntity, {
            activity_type: 'booking class',
            credit_change: -used,
            credit: { id: credit.id },
            user: { id: userId },
            booking: { id: savedBooking.id },
            created_at: new Date(),
          });

          creditToUse -= used;
        }

        return {
          booking: savedBooking,
          kelas,
        };
      } else {
        // Booking aktif / masih confirmed → double booking
        throw new BadRequestException('Already booked this class');
      }
    }

    // Kalau belum pernah booking, jalankan logic lama (code lo yang sekarang)
    const activePackages =
      await this.creditService.getUserActivePackages(userId);

    if (!activePackages || !activePackages.length) {
      throw new BadRequestException('No active package found');
    }

    const allowedClasses = activePackages.flatMap((pkg) => {
      return pkg.allowedClasses || [];
    });

    const isAllowed = allowedClasses.some(
      (allowed) =>
        allowed.nameClass === kelas.name_class &&
        allowed.instructorLevel === kelas.instructorLevel,
    );

    if (!isAllowed) {
      throw new BadRequestException(
        'Sorry, your current package cant be used for this class.',
      );
    }

    const creditNeed = kelas.credit_required;

    const activeCredits = await this.creditRepo.findActiveCreditsByUser(userId);

    if (!activeCredits.length) {
      throw new BadRequestException('No active credit found');
    }

    const totalCredits = activeCredits.reduce(
      (sum, c) => sum + c.remaining_credit,
      0,
    );

    if (totalCredits < creditNeed) {
      throw new BadRequestException('Not enough credit');
    }

    const booking = queryRunner.manager.create(BookingClassEntity, {
      user: { id: userId },
      class: { id: classId },
      credit_used: creditNeed,
      status: BookingStatus.Confirmed,
      created_at: new Date(),
    });

    const savedBooking2 = await queryRunner.manager.save(booking);

    kelas.remaining_capacity -= 1;
    if (kelas.remaining_capacity === 0) {
      kelas.status = 'FULL';
    }

    await queryRunner.manager.save(ClassEntity, kelas);

    let creditToUse = creditNeed;

    for (const credit of activeCredits) {
      if (creditToUse <= 0) break;

      const used = Math.min(credit.remaining_credit, creditToUse);

      await queryRunner.manager.update(
        CreditEntity,
        { id: credit.id },
        { remaining_credit: credit.remaining_credit - used },
      );

      await queryRunner.manager.save(CreditActivityEntity, {
        activity_type: 'booking class',
        credit_change: -used,
        credit: { id: credit.id },
        user: { id: userId },
        booking: { id: savedBooking2.id },
        created_at: new Date(),
      });

      creditToUse -= used;
    }

    return {
      booking: savedBooking2,
      kelas,
    };
  }

  async bookClass(userId: number, classId: number) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { booking, kelas } = await this.handleBookClass(
        queryRunner,
        userId,
        classId,
      );

      await queryRunner.commitTransaction();

      return {
        message: 'Booking success',
        booking_status: booking.status,
        remaining_capacity: kelas.remaining_capacity,
        class_status: kelas.status,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async bookViaAdmin(adminUserId: number, userId: number, classId: number) {
    return this.bookClass(userId, classId);
  }

  async rescheduleBooking(
    bookingId: number,
    newClassId: number,
    reason: string,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const booking = await manager.findOne(BookingClassEntity, {
        where: { id: bookingId },
        relations: ['class', 'user'],
      });

      if (!booking) {
        throw new NotFoundException('Booking tidak ditemukan.');
      }

      if (booking.status !== BookingStatus.Confirmed) {
        throw new BadRequestException(
          'Booking belum dikonfirmasi, tidak bisa reschedule.',
        );
      }

      if (booking.reschedule_count >= 1) {
        throw new BadRequestException(
          'Booking ini sudah pernah di-reschedule.',
        );
      }

      const newClass = await manager.findOne(ClassEntity, {
        where: { id: newClassId },
      });

      if (!newClass) {
        throw new NotFoundException('Kelas tujuan tidak ditemukan.');
      }

      if (newClass.status === 'CANCELLED') {
        throw new BadRequestException('Kelas tujuan dibatalkan.');
      }

      if (newClass.status === 'COMPLETED') {
        throw new BadRequestException('Kelas tujuan sudah selesai.');
      }

      if (newClass.remaining_capacity <= 0) {
        throw new BadRequestException('Kelas tujuan sudah penuh.');
      }

      if (booking.class.id === newClass.id) {
        throw new BadRequestException(
          'Tidak bisa reschedule ke kelas yang sama.',
        );
      }

      if (
        booking.class.name_class !== newClass.name_class ||
        booking.class.instructorLevel !== newClass.instructorLevel
      ) {
        throw new BadRequestException(
          'Reschedule hanya boleh ke kelas dengan tipe yang sama.',
        );
      }

      const conflictBooking = await manager
        .createQueryBuilder(BookingClassEntity, 'b')
        .leftJoin('b.class', 'c')
        .where('b.user_id = :userId', { userId: booking.user.id })
        .andWhere('b.status = :status', {
          status: BookingStatus.Confirmed,
        })
        .andWhere('c.date = :date', { date: newClass.date })
        .andWhere('b.id != :bookingId', { bookingId })
        .getOne();

      console.log('conflictBooking:', conflictBooking);

      if (conflictBooking) {
        throw new BadRequestException(
          'User sudah punya booking di tanggal yang sama.',
        );
      }

      const oldClass = booking.class;

      oldClass.remaining_capacity += 1;
      newClass.remaining_capacity -= 1;

      oldClass.status = oldClass.remaining_capacity > 0 ? 'AVAILABLE' : 'FULL';
      newClass.status = newClass.remaining_capacity > 0 ? 'AVAILABLE' : 'FULL';

      await manager.save(ClassEntity, oldClass);
      await manager.save(ClassEntity, newClass);

      booking.class = newClass;
      booking.reschedule_count += 1;
      booking.reschedule_reason = reason;
      booking.last_rescheduled_at = new Date();
      booking.rescheduled_by_admin = true;

      await manager.save(BookingClassEntity, booking);

      await manager.save(BookingRescheduleHistoryEntity, {
        booking,
        from_class: oldClass,
        to_class: newClass,
        reason,
        rescheduled_by_admin: true,
      });

      return {
        status: true,
        message: 'Jadwal booking berhasil diubah.',
      };
    });
  }

  async findAllClassUser(userId: number) {
    return this.bookingRepo.findAllClassBookingUser(userId);
  }
  async getBookings() {
    return this.bookingRepo.findAll();
  }

  async cancelClassFromUser(userId: number, classId: number) {
    return this.dataSource.transaction(async (manager) => {
      const booking = await manager.findOne(BookingClassEntity, {
        where: {
          user: { id: userId },
          class: { id: classId },
          status: BookingStatus.Confirmed,
          is_active: true,
        },
        relations: ['class', 'user'],
      });

      if (!booking) {
        throw new BadRequestException('Booking not found or already cancelled');
      }

      const now = new Date();
      const classStart = new Date(booking.class.date);

      const hoursDiff =
        (classStart.getTime() - now.getTime()) / (1000 * 60 * 60);
      if (hoursDiff < 12) {
        throw new BadRequestException(
          'Cannot cancel class less than 12 hours before start',
        );
      }

      const creditToRefund = booking.class.credit_required;

      const credits = await manager.find(CreditEntity, {
        where: { user_id: userId },
        order: { expired_at: 'ASC', created_at: 'ASC' },
        relations: ['package'],
      });

      if (!credits.length) {
        throw new BadRequestException('No credit found to refund');
      }

      booking.status = BookingStatus.CANCELLED;
      booking.is_active = false;
      await manager.save(booking);

      booking.class.remaining_capacity += 1;
      if (booking.class.status === 'FULL') {
        booking.class.status = 'AVAILABLE';
      }
      await manager.save(ClassEntity, booking.class);

      let remainingRefund = creditToRefund;

      for (const credit of credits) {
        if (remainingRefund <= 0) break;

        if (credit.package?.creditScheme === CreditScheme.UNLIMITED) {
          const refundable = credit.remaining_credit === 0 ? 1 : 0;

          if (refundable > 0) {
            credit.remaining_credit += refundable;
            remainingRefund -= refundable;

            await manager.save(CreditEntity, credit);

            await manager.save(CreditActivityEntity, {
              activity_type: 'REFUND',
              credit_change: refundable,
              credit: credit,
              user: booking.user,
              booking: booking,
              created_at: new Date(),
            });
          }

          continue;
        }

        const refundable = credit.total_credit - credit.remaining_credit;
        if (refundable <= 0) continue;

        const refund = Math.min(refundable, remainingRefund);
        credit.remaining_credit += refund;
        remainingRefund -= refund;

        await manager.save(CreditEntity, credit);

        await manager.save(CreditActivityEntity, {
          activity_type: 'REFUND',
          credit_change: refund,
          credit: credit,
          user: booking.user,
          booking: booking,
          created_at: new Date(),
        });
      }

      if (remainingRefund > 0) {
        throw new BadRequestException('Refund credit mismatch');
      }

      return {
        status: true,
        message: 'Class cancelled & credit refunded successfully',
      };
    });
  }

  async getBookingId(id: number) {
    return this.bookingRepo.findById(id);
  }
  async getUserUpcomingClasses(userId: number) {
    const bookings = await this.bookingRepo.findUserUpcomingClasses(userId);

    return bookings.map((b) => ({
      bookingId: b.id,
      classId: b.class.id,
      nameClass: b.class.name_class,
      typeClass: b.class.type_class,
      instructor: b.class.instructor,
      date: b.class.date,
      duration: b.class.duration,
      creditUsed: b.class.credit_required,
      bookingStatus: b.status,
      classStatus: b.class.status,
    }));
  }

  async getUserHistoryClasses(userId: number) {
    const bookings = await this.bookingRepo.findUserHistoryClasses(userId);

    return bookings.map((b) => ({
      bookingId: b.id,
      classId: b.class.id,
      nameClass: b.class.name_class,
      typeClass: b.class.type_class,
      instructor: b.class.instructor,
      date: b.class.date,
      duration: b.class.duration,
      creditUsed: b.class.credit_required,
      bookingStatus: b.status,
      classStatus: b.class.status,
    }));
  }
}
