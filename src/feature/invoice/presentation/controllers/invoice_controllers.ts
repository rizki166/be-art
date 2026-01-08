import {
  Controller,
  Get,
  Param,
  Res,
  HttpException,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { InvoiceService } from '../../application/invoice_service';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { AdminGuard } from 'src/feature/auth/presentation/guard/admin_guard';

@Controller('api/invoice')
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  @UseGuards(AuthGuard, AdminGuard)
  @Get()
  async getAllInvoices() {
    const invoices = await this.invoiceService.findAll();
    return {
      status: true,
      message: 'Invoices retrieved successfully',
      data: invoices,
    };
  }

  @Get(':id')
  async getInvoiceById(@Param('id') id: string) {
    const invoiceId = parseInt(id, 10);
    const invoice = await this.invoiceService.findById(invoiceId);
    return {
      status: true,
      message: 'Invoice retrieved successfully',
      data: invoice,
    };
  }

  @Get(':id/pdf')
  async getInvoicePdf(@Param('id') id: string, @Res() res: Response) {
    try {
      const invoiceId = parseInt(id, 10);

      const pdfBuffer = await this.invoiceService.generatePdf(invoiceId);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `inline; filename=invoice-${invoiceId}.pdf`,
      );
      res.setHeader('Content-Length', pdfBuffer.length);

      res.send(pdfBuffer);
    } catch (error) {
      console.error(error);
      throw new HttpException(
        'Failed to generate PDF',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('payment/:paymentId')
  getByPaymentId(@Param('paymentId') paymentId: string) {
    return this.invoiceService.getByPaymentId(Number(paymentId));
  }
}
