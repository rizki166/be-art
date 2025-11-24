import { BookingClassEntity } from '../../../../booking/domain/model/entities/booking_entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
// import { UserEntity } from '../../../../auth/domain/model/entities/user_entity';
// import { PackageEntity } from '../../../../package/domain/model/entities/package_entity';

@Entity({ name: 'classes' })
export class ClassEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  name_class: string;

  @Column({ type: 'varchar', length: 100 })
  type_class: string;

  @Column({ type: 'varchar', length: 50 })
  instructor: string;

  @Column({ type: 'varchar', length: 50 })
  duration: string;
  k;
  @Column({ type: 'varchar', length: 50 })
  capacity: string;

  // @Column({ type: 'varchar', length: 50 })
  // total_booked: string;

  @Column({ type: 'varchar', length: 50 })
  credit_required: string;

  @Column({ type: 'timestamp' })
  date: Date;

  @Column({ type: 'varchar', length: 50 })
  status: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updated_at: Date;
  @OneToMany(() => BookingClassEntity, (booking) => booking.class)
  bookings: BookingClassEntity[];

  // @ManyToOne(() => UserEntity)
  // @JoinColumn({ name: 'user_id' })
  // user: UserEntity;

  // @ManyToOne(() => PackageEntity)
  // @JoinColumn({ name: 'package_id' })
  // package: PackageEntity;
}
