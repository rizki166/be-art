import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { Request } from 'express';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { PaymentService } from '../../application/payment_service';
import { CreatePaymentRequest } from '../../domain/model/request/payment_request';

interface AuthenticatedRequest extends Request {
  user?: any;
}

@Controller('api/payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @UseGuards(AuthGuard)
  @Post()
  async createPayment(
    @Body() dto: CreatePaymentRequest,
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = req.user?.id;
    const result = await this.paymentService.createPayment(userId, dto);

    return {
      status: true,
      message: 'Payment created successfully',
      data: result,
    };
  }
  @Get('all')
  getPayments() {
    return this.paymentService.findAll();
  }

  @UseGuards(AuthGuard)
  @Get('totalspent')
  totalspentByUser(@Param('id') id: number) {
    return this.paymentService.totalspentByUser(id);
  }
  @Get(':id')
  getPaymentById(@Param('id') id: number) {
    return this.paymentService.findById(id);
  }
  @Delete(':id')
  deletePayment(@Param('id') id: number) {
    return this.paymentService.removeById(id);
  }

  // @Put(':id')
  // updatePayment(@Param('id') id: number, @Body() data: any) {
  //   return this.paymentService.update(data, id);
  // }
}
