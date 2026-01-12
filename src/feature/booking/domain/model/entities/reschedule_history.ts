import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BookingClassEntity } from './booking_entity';
import { ClassEntity } from '../../../../timetables/domain/model/entities/timetables_entity';

@Entity('booking_reschedule_histories')
export class BookingRescheduleHistoryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => BookingClassEntity, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'booking_id' })
  booking: BookingClassEntity;

  @ManyToOne(() => ClassEntity)
  @JoinColumn({ name: 'from_class_id' })
  from_class: ClassEntity;

  @ManyToOne(() => ClassEntity)
  @JoinColumn({ name: 'to_class_id' })
  to_class: ClassEntity;

  @Column({ type: 'text' })
  reason: string;

  @Column({ default: true })
  rescheduled_by_admin: boolean;

  @CreateDateColumn()
  created_at: Date;
}
