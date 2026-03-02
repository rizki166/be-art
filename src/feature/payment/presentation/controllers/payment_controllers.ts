import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
  Delete,
  Res,
  Query,
  HttpCode,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { PaymentService } from '../../application/payment_service';
import { CreatePaymentRequest } from '../../domain/model/request/payment_request';
import * as ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import { AdminGuard } from 'src/feature/auth/presentation/guard/admin_guard';

interface AuthenticatedRequest extends Request {
  user?: any;
}

@Controller('api/payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @UseGuards(AuthGuard)
  @Post()
  async createPayment(
    @Body() dto: CreatePaymentRequest,
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = req.user.id;
    const result = await this.paymentService.createPayment(userId, dto);

    return {
      status: true,
      message: 'Payment created successfully',
      data: result,
    };
  } 

  // @Get('send-daily-report')
  // // @UseGuards(AuthGuard, AdminGuard)
  // async sendDailyReport(
  //   // @Query('total') total: number,
  //   // @Query('byMethod') byMethod: any,
  // ) {
  //   // @Param('id', ParseIntPipe) id: number
  //   return this.paymentService.sendDailyReport( );
  // }

    @Post('admin/duitku')
    @UseGuards(AuthGuard, AdminGuard)
    async createPaymentDuitkuByAdmin(@Req() req, @Body() body,) {
      return this.paymentService.createPaymentDuitkuByAdmin(req.user.id, body,req);
    }

  @Post('admin/payment')
  @UseGuards(AuthGuard, AdminGuard)
  async createPaymentByAdmin(@Req() req, @Body() body) {
    return this.paymentService.createPaymentManualByAdmin(req.user.id, body);
  }

  @UseGuards(AuthGuard)
  @Post('duitku')
  async createQris(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreatePaymentRequest,
  ) {
    const userId = req.user.id;
    const data = await this.paymentService.createPaymentDuitku(userId, dto,req);

    return {
      status: true,
      message: 'Success',
      data,
    };
  }

  @Post('callback')
  async callback(@Body() payload: any, @Res() res: Response) {
    try {
      const result = await this.paymentService.callback(payload);
      return res.status(200).json(result);
    } catch (err: any) {
      console.error('Callback error:', err.message);
      return res.status(400).json({ status: 'failed', message: err.message });
    }
  }

  // @Post('duitku')
  // async handleWebhook(@Body() payload: any) {
  //   const referenceId = payload.merchantOrderId;
  //   const status = payload.status;
  //   return this.paymentService.processWebhook(referenceId, status);
  // }

  @Get('all')
  getPayments() {
    return this.paymentService.findAll();
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getPaymentByUser(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.paymentService.findByUserid(userId);
  }
  @Get('export')
  async export(
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Query('format') format: 'excel' | 'pdf',
    @Res() res: Response,
  ) {
    let payments = await this.paymentService.findAll();
    payments = payments.filter((p) => p.status === 'success');

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      payments = payments.filter((p) => {
        const createdAt = new Date(p.created_at);
        return createdAt >= start && createdAt <= end;
      });
    }

    if (format === 'excel') {
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet('Payments');

      sheet.columns = [
        { header: 'ID', key: 'id', width: 10 },
        { header: 'Name', key: 'name_in_card', width: 15 },
        { header: 'Package', key: 'package', width: 25 },
        { header: 'Amount', key: 'amount', width: 15 },
        { header: 'Status', key: 'status', width: 15 },
        { header: 'Payment Method', key: 'payment_method', width: 20 },
        { header: 'Created At', key: 'created_at', width: 25 },
      ];

      payments.forEach((p) => {
        sheet.addRow({
          id: p.id,
          name_in_card: p.name_in_card,
          package: p.package?.name ?? 'N/A',
          amount: p.amount,
          status: p.status,
          payment_method: p.payment_method,
          created_at: p.created_at,
        });
      });

      res.setHeader(
        'Content-Disposition',
        'attachment; filename="payments.xlsx"',
      );
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );

      res.flushHeaders();
      await workbook.xlsx.write(res);
      return res.end();
    }

    if (format === 'pdf') {
      const doc = new PDFDocument({ margin: 30, size: 'A4' });

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="payments.pdf"',
      );

      res.flushHeaders();
      doc.pipe(res);

      doc.fontSize(18).text('Payment Report', { align: 'center' });
      doc.moveDown();

      payments.forEach((p) => {
        doc
          .fontSize(12)
          .text(
            `ID: ${p.id} | User: ${p.user_id} | Package: ${p.package?.name ?? 'N/A'} | Amount: ${p.amount} | Status: ${p.status} | Method: ${p.payment_method} | Created At: ${p.created_at}`,
          );
        doc.moveDown(0.5);
      });

      doc.end();
      return;
    }

    return res.status(400).json({ status: false, message: 'Invalid format' });
  }

  @Get('pdf')
  async getPaymentsByDate(
    @Query('status') status?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    let payments = await this.paymentService.findAllWithPackage();

    if (status) {
      payments = payments.filter((p) => p.status === status);
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      payments = payments.filter((p) => {
        const createdAt = new Date(p.created_at);
        return createdAt >= start && createdAt <= end;
      });
    }

    return payments.map((p) => ({
      ...p,
      package_name: p.package?.name ?? 'N/A',
    }));
  }

  // @Post('expire-pending')
  // @HttpCode(HttpStatus.OK)
  // async expirePendingPayments() {
  //   await this.paymentService.expirePendingPayments();
  //   return {
  //     status: true,
  //     message:
  //       'Pending payments processed and expired if older than 30 minutes',
  //   };
  // }
  @UseGuards(AuthGuard)
  @Get('totalspent')
  totalspentByUser(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.paymentService.totalspentByUser(userId);
  }
  // @UseGuards(AuthGuard)
  // @Post('duitku')
  // async duitku(
  //   @Body() dto: CreatePaymentRequest,
  //   @Req() req: AuthenticatedRequest,
  // ) {
  //   const userId = req.user.id;
  //   return await this.paymentService.createDuitkuVAPayment(userId, dto);
  // }

  // @Get('check-payment/:transactionId')
  // async checkPayment(@Param('transactionId') transactionId: string) {
  //   return this.paymentService.checkPaymentStatus(transactionId);
  // }
  @Get(':id')
  async getPayment(@Param('id') id: string) {
    const payment = await this.paymentService.findById(Number(id));
    if (!payment) throw new NotFoundException('Payment not found');
    return { status: true, message: 'Success', data: payment };
  }
  @Delete(':id')
  deletePayment(@Param('id') id: number) {
    return this.paymentService.removeById(id);
  }

  // @Get('export/excel')
  // async exportExcel(@Res() res: Response) {
  //  const payments = (await this.paymentService.findAll()).filter(
  //     (p) => p.status === 'success',
  //   );

  //   const workbook = new ExcelJS.Workbook();
  //   const sheet = workbook.addWorksheet('Payments');

  //   sheet.columns = [
  //     { header: 'ID', key: 'id', width: 10 },
  //     { header: 'User ID', key: 'user_id', width: 15 },
  //     { header: 'Package', key: 'package', width: 25 },
  //     { header: 'Amount', key: 'amount', width: 15 },
  //     { header: 'Status', key: 'status', width: 15 },
  //     { header: 'Payment Method', key: 'payment_method', width: 20 },
  //     { header: 'Created At', key: 'created_at', width: 25 },
  //   ];

  //   payments.forEach((p) => {
  //     sheet.addRow({
  //       id: p.id,
  //       user_id: p.user_id,
  //       package: p.package?.name ?? 'N/A',
  //       amount: p.amount,
  //       status: p.status,
  //       payment_method: p.payment_method,
  //       created_at: p.created_at,
  //     });
  //   });

  //   res.setHeader(
  //     'Content-Disposition',
  //     'attachment; filename="payments.xlsx"',
  //   );
  //   res.setHeader(
  //     'Content-Type',
  //     'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //   );

  //   await workbook.xlsx.write(res);
  //   res.end();
  // }

  // @Get('export/pdf')
  // async exportPdf(@Res() res: Response) {
  //   const payments = (await this.paymentService.findAll()).filter(
  //     (p) => p.status === 'success',
  //   );

  //   const doc = new PDFDocument({ margin: 30, size: 'A4' });

  //   res.setHeader('Content-Type', 'application/pdf');
  //   res.setHeader('Content-Disposition', 'attachment; filename="payments.pdf"');

  //   doc.pipe(res);

  //   doc.fontSize(18).text('Payment Report', { align: 'center' });
  //   doc.moveDown();

  //   payments.forEach((p) => {
  //     doc
  //       .fontSize(12)
  //       .text(
  //         `ID: ${p.id} | User: ${p.user_id} | Package: ${p.package?.name ?? 'N/A'} | Amount: ${p.amount} | Status: ${p.status} | Method: ${p.payment_method} | Created At: ${p.created_at}`,
  //       );
  //     doc.moveDown(0.5);
  //   });

  //   doc.end();
  // }
}
