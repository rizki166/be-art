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

@Entity({ name: 'payments' })
export class PaymentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, nullable: false })
  transaction_id: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ type: 'int', nullable: false })
  user_id: number;

  @ManyToOne(() => PackageEntity)
  @JoinColumn({ name: 'package_id' })
  package: PackageEntity;

  @Column({ type: 'int', nullable: false })
  package_id: number;

  @Column({ type: 'int', default: 0 })
  amount: number;

  @Column({ type: 'varchar', length: 50 })
  payment_method: string;

  @Column({ type: 'varchar', nullable: true })
  name_in_card?: string;

  @Column({ type: 'varchar', nullable: true })
  card_number?: string;

  @Column({ type: 'varchar', nullable: true })
  card_expired?: string;

  @Column({ type: 'varchar', nullable: true })
  cvv_cvc?: string;

  @Column({ type: 'varchar', nullable: true })
  email?: string;

  @Column({ type: 'varchar', nullable: true })
  phone_number?: string;

  @Column({ type: 'varchar', default: 'pending' })
  status: string;

  @Column({ type: 'varchar', nullable: true })
  va_number?: string;
  
  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updated_at: Date;
}
