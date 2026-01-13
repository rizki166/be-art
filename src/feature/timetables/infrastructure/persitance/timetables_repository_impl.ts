import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { ClassEntity } from '../../domain/model/entities/timetables_entity';
import { TimetablesRepository } from '../../domain/repository/timetables_repository';

@Injectable()
export class TimetablesRepositoryImpl implements TimetablesRepository {
  constructor(
    @InjectRepository(ClassEntity)
    private readonly repo: Repository<ClassEntity>,
  ) {}

  findAll(): Promise<ClassEntity[]> {
    return this.repo.find();
  }

  findHistoryClassUser(userId: number): Promise<ClassEntity[]> {
    return this.repo
      .createQueryBuilder('class')
      .innerJoin('class.bookings', 'booking')
      .where('booking.user_id = :userId', { userId })
      .andWhere('class.date < NOW()')
      .andWhere('booking.status = :status', { status: 'COMPLETED' })
      .getMany();
  }

  findUpcomingClassUser(userId: number): Promise<ClassEntity[]> {
    return this.repo
      .createQueryBuilder('class')
      .innerJoin('class.bookings', 'booking')
      .where('booking.user_id = :userId', { userId })
      .andWhere('class.date >= NOW()')
      .andWhere('booking.status IN (:...statuses)', {
        statuses: ['BOOKED', 'ATTENDED'],
      })
      .getMany();
  }
  findById(id: number): Promise<ClassEntity | null> {
    return this.repo.findOne({ where: { id } });
  }

  // findByName(name: string): Promise<ClassEntity  | null> {
  //   return this.repo.findOne({ where: { transaction_id: name } });
  // }

  findOne(data: Partial<ClassEntity>): Promise<ClassEntity | null> {
    return this.repo.findOne({
      where: {
        name_class: data.name_class,
        instructor: data.instructor,
        date: data.date,
      },
    });
  }

  create(data: Partial<ClassEntity>): ClassEntity {
    return this.repo.create(data);
  }

  save(data: ClassEntity): Promise<ClassEntity> {
    return this.repo.save(data);
  }

  update(data: ClassEntity, id: number): Promise<ClassEntity | null> {
    return this.repo.save({ ...data, id });
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete(id);
  }
  async markCompletedBefore(): Promise<void> {
    await this.repo
      .createQueryBuilder()
      .update(ClassEntity)
      .set({
        status: 'COMPLETED',
        updated_at: () => 'NOW()',
      })
      .where(
        `
        status IN ('AVAILABLE', 'FULL')
        AND DATE_ADD(date, INTERVAL duration MINUTE) <= NOW()
      `,
      )
      .execute();
  }

  async findAllUpcomingClasses(): Promise<ClassEntity[]> {
    return this.repo.find({ where: { date: LessThan(new Date()) } }); 
  }
}
