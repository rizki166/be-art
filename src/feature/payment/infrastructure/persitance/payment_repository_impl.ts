import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentEntity } from '../../domain/model/entities/payment_entity';
import { PaymentRepository } from '../../domain/repository/payment_repository';

@Injectable()
export class PaymentRepositoryImpl implements PaymentRepository {
  constructor(
    @InjectRepository(PaymentEntity)
    private readonly repo: Repository<PaymentEntity>,
  ) {}

  findAll(): Promise<PaymentEntity[]> {
    return this.repo.find();
  }

  findById(id: number): Promise<PaymentEntity | null> {
    return this.repo.findOne({ where: { id } });
  }

  findByName(name: string): Promise<PaymentEntity | null> {
    return this.repo.findOne({ where: { transaction_id: name } });
  }

  create(data: Partial<PaymentEntity>): PaymentEntity {
    return this.repo.create(data);
  }

  save(data: PaymentEntity): Promise<PaymentEntity> {
    return this.repo.save(data);
  }

  update(data: PaymentEntity, id: number): Promise<PaymentEntity | null> {
    return this.repo.save({ ...data, id });
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
