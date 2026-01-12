import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Column,
  Index,
} from 'typeorm';
import { UserEntity } from '../../../../auth/domain/model/entities/user_entity';
import { ClassEntity } from '../../../../timetables/domain/model/entities/timetables_entity';
import { BookingStatus } from './enum';

@Entity('booking_classes')
@Index(['user', 'class'], { unique: true })
export class BookingClassEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.bookings, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @ManyToOne(() => ClassEntity, (cls) => cls.bookings, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'class_id' })
  class: ClassEntity;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.Pending,
  })
  status: BookingStatus;

  @Column({ type: 'int', default: 0 })
  credit_used: number;

  @Column({ default: true })
  is_active: boolean;


  @Column({ type: 'int', default: 0 })
  reschedule_count: number; 
  @Column({ type: 'text', nullable: true })
  reschedule_reason?: string;

  @Column({ type: 'timestamp', nullable: true })
  last_rescheduled_at?: Date;

  @Column({ default: false })
  rescheduled_by_admin: boolean;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
