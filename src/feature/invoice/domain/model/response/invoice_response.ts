import { InvoiceEntity } from '../entities/invoice_entity';

export class InvoiceResponse {
  id: number;
  invoiceNumber: string;
  paymentId: number;
  currency: string;
  subTotal: number;
  discount: number;
  total: number;
  status: string;
  productName: string;
  quantityProduct: number;
  unitPriceProduct: number;
  totalPriceProduct: number;
  nameUser: string;
  emailUser: string;
  phoneNumberUser: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(entity: InvoiceEntity) {
    this.id = entity.id;
    this.invoiceNumber = entity.invoiceNumber;
    this.paymentId = entity.paymentID;
    this.currency = entity.currency;
    this.subTotal = entity.subTotal;
    this.discount = entity.discount;
    this.total = entity.total;
    this.status = entity.status;
    this.productName = entity.productName;
    this.quantityProduct = entity.quantityProduct;
    this.unitPriceProduct = entity.unitPriceProduct;
    this.totalPriceProduct = entity.totalPriceProduct;
    this.nameUser = entity.nameUser;
    this.emailUser = entity.emailUser;
    this.phoneNumberUser = entity.phoneNumberUser;
    this.createdAt = entity.createdAt;
    this.updatedAt = entity.updatedAt;
  }
}
