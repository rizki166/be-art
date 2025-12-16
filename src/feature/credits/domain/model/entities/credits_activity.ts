import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { CreditEntity } from './credits_entity';
import { UserEntity } from '../../../../auth/domain/model/entities/user_entity';
import { PackageEntity } from '../../../../package/domain/model/entities/package_entity';
import { PaymentEntity } from '../../../../payment/domain/model/entities/payment_entity';
import { BookingClassEntity } from '../../../../booking/domain/model/entities/booking_entity';

@Entity({ name: 'credit_activities' })
export class CreditActivityEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => CreditEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'credit_id' })
  credit: CreditEntity;

  @Column()
  activity_type: string;

  @Column({ type: 'int' })
  credit_change: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ManyToOne(() => PackageEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'package_id' })
  package: PackageEntity;

  @ManyToOne(() => PaymentEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'payment_id' })
  payment: PaymentEntity;

  @ManyToOne(() => BookingClassEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'booking_class_id' })
  booking: BookingClassEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;
}
