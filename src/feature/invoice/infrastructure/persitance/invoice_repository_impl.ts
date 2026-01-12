import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, Repository } from 'typeorm';
import { InvoiceRepository } from '../../domain/repository/invoice_repository';
import { InvoiceEntity } from '../../domain/model/entities/invoice_entity';
// import { ClassEntity } from '../../domain/model/entities/invoice_entity';
// import { TimetablesRepository } from '../../domain/repository/invoice_repository';

@Injectable()
export class InvoiceRepositoryImpl implements InvoiceRepository {
  constructor(
    @InjectRepository(InvoiceEntity)
    private readonly repo: Repository<InvoiceEntity>,
  ) {}

  findAll(): Promise<InvoiceEntity[]> {
    return this.repo.find();
  }
  findById(id: number): Promise<InvoiceEntity | null> {
    return this.repo.findOneBy({ id });
  }
  findByPaymentId(paymentId: number): Promise<InvoiceEntity | null> {
    return this.repo.findOne({
      where: {
        paymentID: paymentId, 
      },
    });
  }
}
