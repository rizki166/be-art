import { Inject, Injectable, NotFoundException,Logger } from '@nestjs/common';
import { CreatePaymentRequest } from '../domain/model/request/payment_request';
import { PaymentResponse } from '../domain/model/response/payment_response';
import {
  PAYMENT_REPOSITORY,
  PaymentRepository,
} from '../domain/repository/payment_repository';
import {
  PACKAGE_REPOSITORY,
  PackageRepository,
} from '../../package/domain/repository/package_repository';
import { PaymentEntity } from '../domain/model/entities/payment_entity';
import {
  CREDITS_REPOSITORY,
  CreditsRepository,
} from 'src/feature/credits/domain/repository/credits_repository';
import {
  CREDIT_ACTIVITY_REPOSITORY,
  CreditActivityRepository,
} from 'src/feature/credits/domain/repository/credit_activity_repository';
import { CreditActivityEntity } from 'src/feature/credits/domain/model/entities/credits_activity';
import { DataSource } from 'typeorm';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';
import { PackageEntity } from 'src/feature/package/domain/model/entities/package_entity';
import axios from 'axios';
import { InvoiceEntity } from 'src/feature/invoice/domain/model/entities/invoice_entity';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class PaymentService {

      private readonly logger = new Logger(PaymentService.name)
  constructor(
    private readonly dataSource: DataSource,


    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepository: PaymentRepository,

    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepository: CreditsRepository,

    @Inject(PACKAGE_REPOSITORY)
    private readonly packageRepository: PackageRepository,

    @Inject(CREDIT_ACTIVITY_REPOSITORY)
    private readonly creditActivityRepository: CreditActivityRepository,
  ) {}

  async findAll(): Promise<PaymentEntity[]> {
    return this.paymentRepository.findAll();
  }

  async findById(id: number): Promise<PaymentEntity | null> {
    return this.paymentRepository.findById(id);
  }

  async findAllWithPackage(): Promise<PaymentEntity[]> {
    return this.paymentRepository.findAllWithPackage();
  }

  async createPayment(
    userId: number,
    dto: CreatePaymentRequest,
  ): Promise<PaymentResponse & { invoiceId: number }> {
    const pkg = await this.packageRepository.findById(dto.package_id);
    if (!pkg) throw new NotFoundException('Package not found');

    const payment = this.paymentRepository.create({
      transaction_id: `TRX-${Date.now()}`,
      user_id: userId,
      package_id: dto.package_id,
      amount: pkg.price,
      payment_method: dto.payment_method,
      name_in_card: dto.name_in_card,
      card_number: dto.card_number,
      card_expired: dto.card_expired,
      cvv_cvc: dto.cvv_cvc,
      email: dto.email,
      phone_number: dto.phone_number,
      status: dto.payment_method === 'credit_card' ? 'success' : 'pending',
    });

    const savedPayment = await this.paymentRepository.save(payment);

    let invoiceId: number | null = null;

    if (savedPayment.status === 'success') {
      invoiceId = await this.generateCredit(savedPayment, pkg);
    }

    return {
      ...new PaymentResponse(savedPayment),
      invoiceId: invoiceId ?? 0,
    };
  }

  async createQrisPayment(userId: number, dto: CreatePaymentRequest) {
    const pkg = await this.packageRepository.findById(dto.package_id);
    if (!pkg) throw new NotFoundException('Package not found');

    const PAYMENT_REPO_ID = '89e07945-5988-4341-ad83-0b63cbc02ae7';
    const PAYMENT_TOKEN =
      'aBkn503LALzK7pBvLAdEImW8NEAzwfi589RdPjWfjhnLJirzAmb137Qf9Jde';
    const APP_URL = 'http://localhost:3000/api/payment/callback';

    const payment = this.paymentRepository.create({
      transaction_id: `QRIS-${Date.now()}`,
      user_id: userId,
      package_id: pkg.id,
      amount: pkg.price,
      payment_method: 'qris',
      email: dto.email,
      phone_number: dto.phone_number,
      status: 'pending',
    });

    const savedPayment = await this.paymentRepository.save(payment);

    let resData;
    try {
      const payload: any = {
        paymentRepositoryId: PAYMENT_REPO_ID,
        paymentAmount: payment.amount,
        merchantOrderId: String(savedPayment.id),
        productDetails: 'Pembayaran QRIS',
        expiryPeriod: 100,
        mode: 'sandbox',
        firstName: 'Sandbox',
        lastName: 'User',
        email: dto.email,
        address: 'Jakarta',
        phone: dto.phone_number,
        returnUrl: APP_URL,
      };

      const res = await axios.post(
        'https://be-payment.lugu.id/api/order/create',
        payload,
        {
          headers: {
            Token: PAYMENT_TOKEN,
            'Content-Type': 'application/json',
          },
        },
      );

      resData = res.data?.data;
    } catch (err: any) {
      console.error('Duitku API error:', err.response?.data || err.message);
      throw new Error('Failed to create QRIS payment');
    }

    if (!resData?.result) {
      console.error('Duitku response invalid:', resData);
      throw new Error('Invalid response from payment gateway');
    }

    return {
      payment_id: savedPayment.id,
      transaction_id: savedPayment.transaction_id,
      qr_string: resData.result.qrString,
      payment_url: resData.result.paymentUrl,
    };
  }

  async qrisCallback(payload: any) {
    const { referenceId } = payload;

    const payment =
      await this.paymentRepository.findByTransactionId(referenceId);
    if (!payment) throw new NotFoundException('Payment not found');

    try {
      const res = await axios.get(
        `${process.env.PAYMENT_BASE_URL}/order/checkOrderStatus`,
        {
          params: { reference: referenceId },
          headers: { Token: process.env.PAYMENT_TOKEN },
        },
      );

      const duitkuStatus = res.data?.data?.status;

      if (duitkuStatus === 'SUCCESS') {
        payment.status = 'success';
        await this.paymentRepository.save(payment);

        const pkg = await this.packageRepository.findById(payment.package_id);
        if (pkg) await this.generateCredit(payment, pkg);

        return { status: true, message: 'Payment success' };
      } else if (duitkuStatus === 'FAILED') {
        payment.status = 'failed';
        await this.paymentRepository.save(payment);
        return { status: false, message: 'Payment failed' };
      } else {
        return { status: false, message: 'Payment pending' };
      }
    } catch (err) {
      console.error(err);
      return { status: false, message: 'Error verifying payment' };
    }
  }

  private async generateCredit(
    payment: PaymentEntity,
    pkg: PackageEntity,
  ): Promise<number> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const expiredDate = new Date();
      expiredDate.setDate(expiredDate.getDate() + (pkg.validity || 30));

      const credit = queryRunner.manager.getRepository(CreditEntity).create({
        user_id: payment.user_id,
        package_id: pkg.id,
        remaining_credit: pkg.credit,
        total_credit: pkg.credit,
        expired_at: expiredDate,
        payment_id: payment.id,
      });

      const savedCredit = await queryRunner.manager
        .getRepository(CreditEntity)
        .save(credit);

      const activity = queryRunner.manager
        .getRepository(CreditActivityEntity)
        .create({
          activity_type: 'purchase',
          credit_change: pkg.credit,
          credit: { id: savedCredit.id },
          user: { id: payment.user_id },
          payment: { id: payment.id },
          package: { id: pkg.id },
        });

      await queryRunner.manager
        .getRepository(CreditActivityEntity)
        .save(activity);

      const invoice = queryRunner.manager.getRepository(InvoiceEntity).create({
        invoiceNumber: `INV-${Date.now()}`,
        payment: { id: payment.id },
        paymentID: payment.id,
        currency: 'IDR',
        subTotal: payment.amount,
        discount: 0,
        total: payment.amount,
        status: 'paid',
        productName: pkg.name,
        nameUser: payment.name_in_card ?? 'Customer',
        emailUser: payment.email,
        phoneNumberUser: payment.phone_number,
        quantityProduct: 1,
        unitPriceProduct: payment.amount,
        totalPriceProduct: payment.amount,
      });

      const savedInvoice = await queryRunner.manager
        .getRepository(InvoiceEntity)
        .save(invoice);

      await queryRunner.commitTransaction();
      return savedInvoice.id;
    } catch (e) {
      await queryRunner.rollbackTransaction();
      throw e;
    } finally {
      await queryRunner.release();
    }
  }

  async processWebhook(referenceId: string, status: string) {
    const payment =
      await this.paymentRepository.findByTransactionId(referenceId);
    if (!payment) throw new NotFoundException('Payment not found');

    if (status === 'SUCCESS') {
      payment.status = 'success';
      await this.paymentRepository.save(payment);

      const pkg = await this.packageRepository.findById(payment.package_id);
      if (pkg) await this.generateCredit(payment, pkg);
    } else if (status === 'FAILED') {
      payment.status = 'failed';
      await this.paymentRepository.save(payment);
    }

    return { status: true, message: `Payment ${status} processed` };
  }

  async removeById(id: number): Promise<void> {
    await this.paymentRepository.removeById(id);
  }

  async update(data: PaymentEntity, id: number): Promise<PaymentEntity | null> {
    return this.paymentRepository.update(data, id);
  }

  async totalspentByUser(userId: number): Promise<number> {
    return this.paymentRepository.totalspentByUser(userId);
  }

  async findByUserid(userId: number): Promise<PaymentEntity[]> {
    return this.paymentRepository.findByUserid(userId);
  }
  async expirePendingPayments(): Promise<void> {
    const payments = await this.paymentRepository.findAll();
    const now = new Date();

    for (const payment of payments) {
      if (payment.status === 'pending') {
        const createdAt = new Date(payment.created_at);
        const diffMinutes = (now.getTime() - createdAt.getTime()) / 1000 / 60;

        if (diffMinutes > 30) {
          payment.status = 'failed';
          await this.paymentRepository.save(payment);
          this.logger.log(
            `Payment ${payment.transaction_id} expired and marked as failed`,
          );
        }
      }
    }
  }

  @Cron(CronExpression.EVERY_5_MINUTES)
  handleCron() {
    this.logger.log('Running cron job: expire pending payments');
    this.expirePendingPayments();
  }
}
