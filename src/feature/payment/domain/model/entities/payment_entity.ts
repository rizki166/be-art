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

  @Column({ type: 'varchar', length: 100, nullable: true })
  transaction_id?: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ type: 'int' })
  user_id: number;

  @ManyToOne(() => PackageEntity)
  @JoinColumn({ name: 'package_id' })
  package: PackageEntity;

  @Column({ type: 'int' })
  package_id: number;

  @Column({ type: 'int' })
  amount: number;

  @Column({ type: 'varchar', length: 50 })
  payment_method: string;

  @Column({ type: 'varchar', default: 'pending' })
  status: 'pending' | 'success' | 'failed';

  @Column({ type: 'varchar', nullable: true })
  va_number?: string;

  @Column({ type: 'text', nullable: true })
  qr_string?: string;

  @Column({ type: 'text', nullable: true })
  payment_url?: string;

  @Column({ type: 'int', nullable: true })
  invoice_id?: number;

  @Column({ type: 'varchar', nullable: true })
  name_in_card?: string;

  @Column({ type: 'varchar', nullable: true })
  email?: string;

  @Column({ type: 'varchar', nullable: true })
  phone_number?: string;

  @Column({ type: 'int', nullable: true })
  created_by_admin: number;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
