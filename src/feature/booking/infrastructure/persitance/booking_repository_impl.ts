import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingClassEntity } from '../../domain/model/entities/booking_entity';
import { BookingClassRepository } from '../../domain/repository/booking_repository';
import { BookingStatus } from '../../domain/model/entities/enum';

@Injectable()
export class BookingClassRepositoryImpl implements BookingClassRepository {
  constructor(
    @InjectRepository(BookingClassEntity)
    private readonly repo: Repository<BookingClassEntity>,
  ) {}

  findAll(): Promise<BookingClassEntity[]> {
    return this.repo.find({
      relations: ['user', 'class'],
      order: {
        created_at: 'DESC',
      },
    });
  }

  findById(id: number): Promise<BookingClassEntity | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['user', 'class'],
    });
  }
  async findUserUpcomingClasses(userId: number): Promise<BookingClassEntity[]> {
    return this.repo
      .createQueryBuilder('booking')
      .leftJoinAndSelect('booking.class', 'class')
      .where('booking.user_id = :userId', { userId })
      .andWhere('booking.status != :canceled', {
        canceled: BookingStatus.CANCELLED,
      })
      .andWhere('class.date > NOW()')
      .orderBy('class.date', 'ASC')
      .getMany();
  }

  async findUserHistoryClasses(userId: number): Promise<BookingClassEntity[]> {
    return this.repo
      .createQueryBuilder('booking')
      .leftJoinAndSelect('booking.class', 'class')
      .where('booking.user_id = :userId', { userId })
      .orderBy('class.date', 'DESC')
      .getMany();
  }

  findAllClassBookingUser(userId: number): Promise<BookingClassEntity[]> {
    return this.repo.find({
      where: { user: { id: userId } },
      relations: ['class'],
    });
  }

  // cancelClassfromUser(userId: number, classId: number): Promise<void> {
  //   return this.repo
  //     .createQueryBuilder()
  //     .delete()
  //     .from(BookingClassEntity)
  //     .where('user_id = :userId', { userId })
  //     .andWhere('class_id = :classId', { classId })
  //     .execute();
  // }
  findByUserId(userId: number): Promise<BookingClassEntity[]> {
    return this.repo.find({
      where: { user: { id: userId } },
      relations: ['class'],
    });
  }

  findByClassId(classId: number): Promise<BookingClassEntity[]> {
    return this.repo.find({
      where: { class: { id: classId } },
      relations: ['user'],
    });
  }

  findUserBookingInClass(
    userId: number,
    classId: number,
  ): Promise<BookingClassEntity | null> {
    return this.repo.findOne({
      where: {
        user: { id: userId },
        class: { id: classId },
      },
    });
  }

  create(data: Partial<BookingClassEntity>): BookingClassEntity {
    return this.repo.create(data);
  }

  save(entity: BookingClassEntity): Promise<BookingClassEntity> {
    return this.repo.save(entity);
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete(id);
  }
  async update(
    id: number,
    data: Partial<BookingClassEntity>,
  ): Promise<BookingClassEntity> {
    const booking = await this.repo.findOne({ where: { id } });
    if (!booking) {
      throw new Error('Booking not found');
    }

    // Update the booking fields
    Object.assign(booking, data);

    // Save the updated booking entity
    return this.repo.save(booking);
  }

  
}
