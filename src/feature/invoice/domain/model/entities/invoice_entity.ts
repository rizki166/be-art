import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { PaymentEntity } from '../../../../payment/domain/model/entities/payment_entity';

@Entity({ name: 'invoices' })
export class InvoiceEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  invoiceNumber: string;

  @OneToOne(() => PaymentEntity)
  @JoinColumn({ name: 'payment_id' })
  payment: PaymentEntity;

  @Column({ type: 'int' })
  paymentID: number;

  @Column({ type: 'varchar', length: 50 })
  currency: string;

  @Column({ type: 'int' })
  subTotal: number;

  @Column({ type: 'int', default: 0 })
  discount: number;

  @Column({ type: 'int' })
  total: number;

  @Column({ type: 'varchar', length: 50 })
  status: string;

  @Column({ type: 'varchar', length: 150 })
  productName: string;

  @Column({ type: 'varchar', length: 150 })
  nameUser: string;

  @Column({ type: 'varchar', length: 150 })
  emailUser: string;

  @Column({ type: 'varchar', length: 150 })
  phoneNumberUser: string;
  
  @Column({ type: 'int' })
  quantityProduct: number;

  @Column({ type: 'int' })
  unitPriceProduct: number;

  @Column({ type: 'int' })
  totalPriceProduct: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updatedAt: Date;
}
