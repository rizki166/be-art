import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { DataSource, QueryRunner } from 'typeorm';

import {
  TimetablesRepository,
  TIMETABLES_REPOSITORY,
} from '../domain/repository/timetables_repository';
import { ClassEntity } from '../domain/model/entities/timetables_entity';
import {
  BOOKING_CLASS_REPOSITORY,
  BookingClassRepository,
} from 'src/feature/booking/domain/repository/booking_repository';
import {
  CREDITS_REPOSITORY,
  CreditsRepository,
} from 'src/feature/credits/domain/repository/credits_repository';
import { BookingStatus } from 'src/feature/booking/domain/model/entities/enum';
import { BookingClassEntity } from 'src/feature/booking/domain/model/entities/booking_entity';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';
import { CreditActivityEntity } from 'src/feature/credits/domain/model/entities/credits_activity';
import { BookingRescheduleHistoryEntity } from 'src/feature/booking/domain/model/entities/reschedule_history';
import { ClassEntityPackage } from 'src/feature/class/domain/entities/class.entity';

@Injectable()
export class TimetablesService {
  constructor(
    private readonly dataSource: DataSource,
    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepository: CreditsRepository,
    @Inject(BOOKING_CLASS_REPOSITORY)
    private readonly bookingRepository: BookingClassRepository,
    @Inject(TIMETABLES_REPOSITORY)
    private readonly timetablesRepository: TimetablesRepository,
  ) {}

  async findAll() {
    const data = await this.timetablesRepository.findAll();
    return {
      status: true,
      message: 'Success get timetables',
      data,
    };
  }
  async findById(id: number): Promise<ClassEntity | null> {
    return this.timetablesRepository.findById(id);
  }

  async create(
    data: Partial<ClassEntity> & { classPackageId: number },
  ): Promise<ClassEntity> {
    const date = data.date ? new Date(data.date) : new Date();
    if (isNaN(date.getTime())) {
      throw new BadRequestException('Invalid date format');
    }

    const classPackage = await this.dataSource
      .getRepository(ClassEntityPackage)
      .findOne({
        where: { id: data.classPackageId },
        relations: ['class'],
      });

    if (!classPackage) {
      throw new NotFoundException('Class package tidak ditemukan');
    }

    const name_class = classPackage.nameClass;
    const type_class = classPackage.typeClass;
    const instructorLevel = classPackage.instructorLevel;

    const capacity = Number(data.capacity);
    if (isNaN(capacity) || capacity <= 0) {
      throw new BadRequestException('Invalid capacity value');
    }

    const existingClass = await this.timetablesRepository.findOne({
      name_class,
      instructor: data.instructor,
      date,
    });

    if (existingClass) {
      const existingClassTime = `${new Date(existingClass.date).getHours()}:${new Date(existingClass.date).getMinutes()}`;
      const newClassTime = `${date.getHours()}:${date.getMinutes()}`;
      if (existingClassTime === newClassTime) {
        throw new ConflictException('Class dengan waktu yang sama sudah ada');
      }
    }

    const entity = this.timetablesRepository.create({
      name_class,
      type_class,
      date,
      instructorLevel,
      instructor: data.instructor,
      duration: data.duration,
      capacity,
      remaining_capacity: capacity,
      status: 'AVAILABLE',
      credit_required: data.credit_required ?? 1,
    });

    const savedClass = await this.timetablesRepository.save(entity);

    classPackage.class = savedClass;
    await this.dataSource.getRepository(ClassEntityPackage).save(classPackage);

    return savedClass;
  }

  async removeById(id: number): Promise<void> {
    const relatedBookings = await this.bookingRepository.findByClassId(id);

    if (relatedBookings.length > 0) {
      throw new Error(
        'Cannot delete this class because it is associated with bookings.',
      );
    }

    await this.timetablesRepository.removeById(id);
  }

  async update(data: ClassEntity, id: number): Promise<ClassEntity | null> {
    return this.timetablesRepository.update(data, id);
  }

  async cancelClass(classId: number) {
    return this.dataSource.transaction(async (manager) => {
      const classEntity = await manager.findOne(ClassEntity, {
        where: { id: classId },
      });

      if (!classEntity) {
        throw new NotFoundException('Class not found');
      }

      classEntity.status = 'CANCELLED';
      await manager.save(ClassEntity, classEntity);

      const bookings = await manager.find(BookingClassEntity, {
        where: {
          class: { id: classId },
          status: BookingStatus.Confirmed,
        },
        relations: ['user'],
      });

      const addOneDay = (date: Date) => {
        const d = new Date(date);
        d.setDate(d.getDate() + 1);
        return d;
      };

      for (const booking of bookings) {
        const creditToRefund = booking.credit_used;
        const credits = await manager.find(CreditEntity, {
          where: { user_id: booking.user.id },
          order: { expired_at: 'ASC', created_at: 'ASC' },
        });

        let remainingRefund = creditToRefund;

        for (const credit of credits) {
          if (remainingRefund <= 0) break;

          const refundable = credit.total_credit - credit.remaining_credit;

          if (refundable <= 0) continue;

          const refund = Math.min(refundable, remainingRefund);

          credit.remaining_credit += refund;

          credit.expired_at = addOneDay(credit.expired_at);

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

        booking.status = BookingStatus.CANCELLED;
        booking.is_active = false;
        await manager.save(BookingClassEntity, booking);
      }

      return {
        status: true,
        message:
          'Class cancelled & all credits refunded (expired extended +1 day)',
      };
    });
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
        throw new NotFoundException(
          'Booking tidak ditemukan. Silakan cek kembali.',
        );
      }

      if (booking.status !== BookingStatus.Confirmed) {
        throw new BadRequestException(
          'Booking ini belum dikonfirmasi, jadi tidak bisa dijadwal ulang.',
        );
      }

      if (booking.reschedule_count >= 1) {
        throw new BadRequestException(
          'Booking ini sudah pernah dijadwal ulang dan tidak bisa diubah lagi.',
        );
      }

      const newClass = await manager.findOne(ClassEntity, {
        where: { id: newClassId },
      });

      if (!newClass) {
        throw new NotFoundException('Jadwal kelas tujuan tidak ditemukan.');
      }

      if (newClass.status === 'CANCELLED') {
        throw new BadRequestException('Kelas tujuan sudah dibatalkan.');
      }

      if (newClass.status === 'COMPLETED') {
        throw new BadRequestException(
          'Kelas tujuan sudah selesai dan tidak bisa dipilih.',
        );
      }

      if (newClass.remaining_capacity <= 0) {
        throw new BadRequestException(
          'Kelas tujuan sudah penuh. Silakan pilih jadwal lain.',
        );
      }

      if (booking.class.id === newClass.id) {
        throw new BadRequestException(
          'Tidak bisa memindahkan booking ke kelas yang sama.',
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
        .getOne();

      if (conflictBooking) {
        throw new BadRequestException(
          'Tamu sudah punya booking di tanggal yang sama. Silakan pilih jadwal lain.',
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

  async getClassParticipants(classId: number) {
    const bookings = await this.bookingRepository.findByClassId(classId);
    return bookings.map((b) => ({
      userId: b.user.id,
      name: b.user.name,
      email: b.user.email,
      phone: b.user.phone,
      creditUsed: b.credit_used,
      status: b.status,
    }));
  }

  async findUpcomingClassUser(userId: number): Promise<ClassEntity[]> {
    return this.timetablesRepository.findUpcomingClassUser(userId);
  }

  async findHistoryClassUser(userId: number): Promise<ClassEntity[]> {
    return this.timetablesRepository.findHistoryClassUser(userId);
  }
}
