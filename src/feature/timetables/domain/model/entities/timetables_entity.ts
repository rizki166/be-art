import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Check,
} from 'typeorm';
import { BookingClassEntity } from '../../../../booking/domain/model/entities/booking_entity';

@Entity({ name: 'classes' })
@Check(`remaining_capacity >= 0`)
export class ClassEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name_class: string;

  @Column({ type: 'varchar', length: 100 })
  type_class: string;

  @Column({ type: 'varchar', length: 50 })
  instructor: string;

  @Column({ type: 'int' })
  duration: number;

  @Column({ type: 'int' })
  capacity: number;

  @Column({ type: 'int' })
  remaining_capacity: number;

  @Column({ type: 'int' })
  credit_required: number;

  @Column({ type: 'timestamp' })
  date: Date;

  @Column({
    type: 'enum',
    enum: ['AVAILABLE', 'FULL', 'CANCELLED', 'COMPLETED'],
    default: 'AVAILABLE',
  })
  status: 'AVAILABLE' | 'FULL' | 'CANCELLED' | 'COMPLETED';

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;

  @OneToMany(() => BookingClassEntity, (booking) => booking.class)
  bookings: BookingClassEntity[];
}
