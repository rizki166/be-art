import { PaymentEntity } from '../model/entities/payment_entity';

export const PAYMENT_REPOSITORY = 'PAYMENT_REPOSITORY';

export interface PaymentRepository {
  findAll(): Promise<PaymentEntity[]>;
  findById(id: number): Promise<PaymentEntity | null>;
  findByName(name: string): Promise<PaymentEntity | null>;
  create(data: Partial<PaymentEntity>): PaymentEntity;
  save(data: PaymentEntity): Promise<PaymentEntity>;
  update(data: PaymentEntity, id: number): Promise<PaymentEntity | null>;
  removeById(id: number): Promise<void>;
  totalspentByUser(userId: number): Promise<number>;
}
