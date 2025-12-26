import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
  Delete,
} from '@nestjs/common';
import { Request } from 'express';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { PaymentService } from '../../application/payment_service';
import { CreatePaymentRequest } from '../../domain/model/request/payment_request';

interface AuthenticatedRequest extends Request {
  user?: any;
}

@Controller('api/payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  // ===============================
  // CREATE PAYMENT (CARD / ETC)
  // ===============================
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

  @UseGuards(AuthGuard)
  @Post('qris')
  async createQris(@Req() req, @Body() dto: CreatePaymentRequest) {
    const userId = req.user.id;

    const data = await this.paymentService.createQrisPayment(userId, dto);

    return {
      status: true,
      message: 'Success',
      data,
    };
  }
  @Post('callback')
  async qrisCallback(@Body() payload: any) {
    const result = await this.paymentService.qrisCallback(payload);

    return {
      status: true,
      message: 'Callback processed',
      data: result,
    };
  }

  @Get('all')
  @Post('duitku')
  async handleWebhook(@Body() payload: any) {
    const referenceId = payload.merchantOrderId;
    const status = payload.status; 
    return this.paymentService.processWebhook(referenceId, status);
  }
  getPayments() {
    return this.paymentService.findAll();
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getPaymentByUser(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.paymentService.findByUserid(userId);
  }

  @UseGuards(AuthGuard)
  @Get('totalspent')
  totalspentByUser(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.paymentService.totalspentByUser(userId);
  }

  @Get(':id')
  getPaymentById(@Param('id') id: number) {
    return this.paymentService.findById(id);
  }

  @Delete(':id')
  deletePayment(@Param('id') id: number) {
    return this.paymentService.removeById(id);
  }
}
