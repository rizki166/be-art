import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Column,
} from 'typeorm';
import { UserEntity } from '../../../../auth/domain/model/entities/user_entity';
import { ClassEntity } from '../../../../timetables/domain/model/entities/timetables_entity';

@Entity('booking_classes')
export class BookingClassEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.bookings, { eager: false })
  @JoinColumn({ name: 'user_id' })
  user: Partial<UserEntity>;

  @ManyToOne(() => ClassEntity, (cls) => cls.bookings, { eager: false })
  @JoinColumn({ name: 'class_id' })
  class: Partial<ClassEntity>;

  @Column()
  created_at: Date;

  // @Column()
  // updated_at: Date;
}
