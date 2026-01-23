import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserEntity } from '../../../../auth/domain/model/entities/user_entity';
import { PackageEntity } from '../../../../package/domain/model/entities/package_entity';
import { PaymentEntity } from '../../../../payment/domain/model/entities/payment_entity';

@Entity({ name: 'credits' })
export class CreditEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', default: 0 })
  total_credit: number;

  @Column({ type: 'int', default: 0 })
  remaining_credit: number;

  @Column({ type: 'timestamp', nullable: true })
  time_ago: Date;

  @Column({ type: 'int', default: 0 })
  expired_credit: number;

  @Column({ type: 'timestamp', nullable: true })
  expired_at: Date;

  @ManyToOne(() => UserEntity, (user) => user.credits, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column()
  user_id: number;

  @Column({ default: false })
  is_active: boolean;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  activated_at: Date | null;

  @ManyToOne(() => PackageEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'package_id' })
  package: PackageEntity;

  @Column({ nullable: true })
  package_id: number;

  @ManyToOne(() => PaymentEntity, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'payment_id' })
  payment: PaymentEntity;

  @Column({ nullable: true })
  payment_id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  activity_type: string;

  @Column({ type: 'int', nullable: true })
  credit_change: number;

  @Column({ type: 'timestamp', nullable: true })
  activity_time: Date;
}
