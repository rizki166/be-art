import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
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

@Injectable()
export class TimetablesService {
  constructor(
    @Inject(BOOKING_CLASS_REPOSITORY)
    private readonly bookingRepository: BookingClassRepository,
    @Inject(TIMETABLES_REPOSITORY)
    private readonly timetablesRepository: TimetablesRepository,
  ) {}

  async findAll() {
    const now = new Date();
    await this.timetablesRepository.markCompletedBefore(now);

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
      throw new Error('Invalid date format');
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

    const entity = this.timetablesRepository.create({
      ...data,
      date: date,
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
}
