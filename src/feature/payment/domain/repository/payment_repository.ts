import { PaymentEntity } from '../model/entities/payment_entity';

export const PAYMENT_REPOSITORY = 'PAYMENT_REPOSITORY';

export interface PaymentRepository {
  findAll(): Promise<PaymentEntity[]>;
  findById(id: number): Promise<PaymentEntity | null>;
  findByName(name: string): Promise<PaymentEntity | null>;
  findByUserid(userId: number): Promise<PaymentEntity[]>;
  create(data: Partial<PaymentEntity>): PaymentEntity;
  save(data: PaymentEntity): Promise<PaymentEntity>;
  update(data: PaymentEntity, id: number): Promise<PaymentEntity | null>;
  removeById(id: number): Promise<void>;
  findByTransactionId(transactionId: string): Promise<PaymentEntity | null>;
  findAllWithPackage(): Promise<PaymentEntity[]>;
  totalspentByUser(userId: number): Promise<number>;
  findSuccessfulTrialByUser(
    userId: number,
    packageId: number,
  ): Promise<PaymentEntity | null>;
  // markCompletedBefore(): Promise<void>;

  findLatestByDate(date: string): Promise<PaymentEntity | null>;
  getTodaySummary(): Promise<{
    total: number;
    byMethod: { payment_method: string; total: number }[];
  }>;

}
