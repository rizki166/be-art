// import { ClassEntity } from '../model/entities/invoice_entity';

import { InvoiceEntity } from '../model/entities/invoice_entity';

export const INVOICE_REPOSITORY = 'INVOICE_REPOSITORY';

export interface InvoiceRepository {
  findAll(): Promise<InvoiceEntity[]>;
  findById(id: number): Promise<InvoiceEntity | null>;
  findByPaymentId(paymentID: number): Promise<InvoiceEntity | null>;
}
