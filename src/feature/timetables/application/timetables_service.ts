import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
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

@Injectable()
export class TimetablesService {
  constructor(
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

  async cancelClass(classId: number): Promise<ClassEntity> {
    const classEntity = await this.timetablesRepository.findById(classId);
    if (!classEntity) throw new NotFoundException('Class not found');

    classEntity.status = 'CANCELLED';
    const updatedClass = await this.timetablesRepository.save(classEntity);

    const bookings: BookingClassEntity[] =
      await this.bookingRepository.findByClassId(classId);

    for (const booking of bookings) {
      if (booking.credit_used > 0) {
        await this.creditRepository.addCreditRefund(
          booking.user.id,
          booking.credit_used,
          `Refund for cancelled class ${classEntity.name_class}`,
        );
      }

      booking.status = BookingStatus.CANCELLED;
      await this.bookingRepository.save(booking);
    }

    return updatedClass;
  }

  async getClassParticipants(classId: number) {
    const bookings = await this.bookingRepository.findByClassId(classId);
    return bookings.map((b) => ({
      userId: b.user.id,
      name: b.user.name,
      creditUsed: b.credit_used,
      status: b.status,
    }));
  }
}
