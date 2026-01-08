import {
  Inject,
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import * as PDFDocument from 'pdfkit';

import {
  INVOICE_REPOSITORY,
  InvoiceRepository,
} from '../domain/repository/invoice_repository';
@Injectable()
export class InvoiceService {
  constructor(
    @Inject(INVOICE_REPOSITORY)
    private invoiceRepository: InvoiceRepository,
  ) {}

  async findAll() {
    const data = await this.invoiceRepository.findAll();
    return {
      status: true,
      message: 'Success get invoices',
      data,
    };
  }

  async findById(id: number) {
    const data = await this.invoiceRepository.findById(id);
    return {
      status: true,
      message: 'Success get invoice',
      data,
    };
  }
  async generatePdf(invoiceId: number): Promise<Buffer> {
    const invoice = await this.invoiceRepository.findById(invoiceId);
    if (!invoice) throw new NotFoundException('Invoice not found');

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const buffers: Buffer[] = [];

    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {});

    doc.fontSize(18).text('Invoice', { align: 'right' });

    doc.moveDown();

    doc
      .fontSize(10)
      .fillColor('#5e6470')
      .text('Mira Pilates')
      .text('Business Address')
      .text('Jl. Pancoran No.42A, Pinangsia, Kec. Taman Sari, Jakarta Barat');

    doc.moveDown(2);
    doc.fillColor('#000').fontSize(11).text('Bill To:');
    doc
      .fontSize(10)
      .text(invoice.nameUser)
      .text(invoice.emailUser)
      .text(invoice.phoneNumberUser);

    doc.moveUp(5);
    doc.fontSize(10).fillColor('#000');

    const rightX = 350;
    doc.text(`Transaction ID`, rightX, doc.y);
    doc.text(invoice.payment?.transaction_id ?? '-', rightX + 120, doc.y - 12);

    doc.text(`Invoice Date`, rightX);
    doc.text(
      new Date(invoice.createdAt).toLocaleDateString(),
      rightX + 120,
      doc.y - 12,
    );

    doc.text(`Payment`);
    doc.text(invoice.payment?.payment_method ?? '-', rightX + 120, doc.y - 12);

    doc.text(`Currency`);
    doc.text(invoice.currency, rightX + 120, doc.y - 12);

    doc.moveDown(3);
    doc.fontSize(11).text('Product', 50);
    doc.text('Qty', 300, doc.y - 12);
    doc.text('Unit Price', 350, doc.y - 12);
    doc.text('Total', 450, doc.y - 12);

    doc.moveDown();
    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();

    doc.moveDown();

    doc.fontSize(10);
    doc.text(invoice.productName, 50);
    doc.text(String(invoice.quantityProduct), 300, doc.y - 12);
    doc.text(`IDR ${invoice.unitPriceProduct}`, 350, doc.y - 12);
    doc.text(`IDR ${invoice.totalPriceProduct}`, 450, doc.y - 12);

    doc.moveDown(3);

    doc.text('Discount', 350);
    doc.text(`- IDR ${invoice.discount}`, 450, doc.y - 12);

    doc.text('Sub Total', 350);
    doc.text(`IDR ${invoice.subTotal}`, 450, doc.y - 12);

    doc.fontSize(12).text('Total', 350);
    doc.text(`IDR ${invoice.total}`, 450, doc.y - 14);

    doc.end();

    return Buffer.concat(buffers);
  }

  async getByPaymentId(paymentId: number) {
    const invoice = await this.invoiceRepository.findByPaymentId(paymentId);

    if (!invoice) {
      throw new NotFoundException('Invoice not found for this payment');
    }

    return {
      status: true,
      data: invoice,
    };
  }
}
