import { IsString, IsInt, IsOptional, IsNumber, Length } from 'class-validator';

export class CreateInvoiceRequest {
  @IsString()
  @Length(1, 100)
  invoiceNumber: string;

  @IsInt()
  paymentId: number;

  @IsString()
  currency: string;

  @IsNumber()
  subTotal: number;

  @IsOptional()
  @IsNumber()
  discount?: number;

  @IsNumber()
  total: number;

  @IsString()
  status: string;

  @IsString()
  productName: string;

  @IsInt()
  quantityProduct: number;

  @IsNumber()
  unitPriceProduct: number;

  @IsNumber()
  totalPriceProduct: number;

  @IsString()
  nameUser: string;
  @IsString()
  emailUser: string;
  @IsString()
  phoneNumberUser: string;
}
