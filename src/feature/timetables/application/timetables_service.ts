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

  async create(data: Partial<ClassEntity>): Promise<ClassEntity> {
    const date = data.date ? new Date(data.date) : new Date();

    if (isNaN(date.getTime())) {
      throw new BadRequestException('Invalid date format');
    }

    const classTime = `${date.getHours()}:${date.getMinutes()}`;

    const existingClass = await this.timetablesRepository.findOne({
      name_class: data.name_class,
      instructor: data.instructor,
      date: date,
    });

    if (existingClass) {
      const existingClassTime = `${new Date(existingClass.date).getHours()}:${new Date(existingClass.date).getMinutes()}`;
      if (existingClassTime === classTime) {
        throw new ConflictException('Class with the same time already exists');
      }
    }

    const capacity = Number(data.capacity);

    if (isNaN(capacity) || capacity <= 0) {
      throw new BadRequestException('Invalid capacity value');
    }

    const entity = this.timetablesRepository.create({
      ...data,
      date,
      capacity: capacity,
      remaining_capacity: capacity,
      status: 'AVAILABLE',
    });

    return await this.timetablesRepository.save(entity);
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
        message: 'Class cancelled & all credits refunded',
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
