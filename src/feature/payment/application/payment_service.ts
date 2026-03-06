import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { CreatePaymentRequest } from '../domain/model/request/payment_request';
import { PaymentResponse } from '../domain/model/response/payment_response';
import {
  PAYMENT_REPOSITORY,
  PaymentRepository,
} from '../domain/repository/payment_repository';
import * as nodemailer from 'nodemailer';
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
import { DataSource, In } from 'typeorm';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';
import {
  CreditScheme,
  PackageEntity,
} from 'src/feature/package/domain/model/entities/package_entity';
import axios from 'axios';
import { InvoiceEntity } from 'src/feature/invoice/domain/model/entities/invoice_entity';
import { UserRepository } from 'src/feature/auth/domain/repository/user_repository';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import dayjs from 'dayjs';
import { EmailService } from './email_service';
import { PaymentCronService } from './payment_cron';
@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);

  constructor(
    private readonly dataSource: DataSource,
    private readonly configService: ConfigService,
    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepository: PaymentRepository,

    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepository: CreditsRepository,

    @Inject(PACKAGE_REPOSITORY)
    private readonly packageRepository: PackageRepository,

    @Inject('USER_REPOSITORY')
    private readonly userRepository: UserRepository,
       

    @Inject(CREDIT_ACTIVITY_REPOSITORY)
    private readonly creditActivityRepository: CreditActivityRepository,

     private readonly paymentCronService: PaymentCronService,
    
  ) {}

  async generateTransactionId(): Promise<string> {
    const today = dayjs().format('YYYYMMDD');

    const lastPayment = await this.paymentRepository.findLatestByDate(today);

    let sequence = 1;

    if (lastPayment) {
      const lastSeq = Number(lastPayment.transaction_id!.split('-')[2]);
      sequence = lastSeq + 1;
    }

    return `TRX-${today}-${String(sequence).padStart(4, '0')}`;
  }

  private buildBaseUrls(req: any) {
    const protocol =
      req.headers['x-forwarded-proto'] || req.protocol || 'https';

    const host = req.headers['x-forwarded-host'] || req.get?.('host');

    const backendBaseUrl = `${protocol}://${host}`;

    const frontendBaseUrl =
      req.headers.origin ||
      req.headers.referer?.split('/').slice(0, 3).join('/') ||
      backendBaseUrl;

    return {
      backendBaseUrl,
      frontendBaseUrl,
    };
  }

  private async validateTrialPackage(userId: number, pkg: PackageEntity) {
    if (!pkg.is_trial) return;

    const usedTrial = await this.paymentRepository.findSuccessfulTrialByUser(
      userId,
      pkg.id,
    );

    if (usedTrial) {
      throw new ConflictException('Trial package ini hanya bisa dibeli 1 kali');
    }
  }

  async findAll(): Promise<PaymentEntity[]> {
    return this.paymentRepository.findAll();
  }

  async findById(id: number): Promise<PaymentEntity | null> {
    return this.paymentRepository.findById(id);
  }

  async findAllWithPackage(): Promise<PaymentEntity[]> {
    return this.paymentRepository.findAllWithPackage();
  }

  async createPaymentDuitkuByAdmin(
    adminId: number,
    dto: {
      target_user_id: number;
      package_id: number;
      payment_method: string;
      email: string;
      phone_number: string;
      name_in_card: string;
    },
    req: any,
  ) {
    const admin = await this.userRepository.findById(adminId);
    if (!admin) {
      this.logger.error('Admin not found', { adminId });
      throw new NotFoundException('Admin not found');
    }

    const targetUser = await this.userRepository.findById(dto.target_user_id);
    if (!targetUser) {
      this.logger.error('Target user not found', {
        target_user_id: dto.target_user_id,
      });
      throw new NotFoundException('Target user not found');
    }

    const pkg = await this.packageRepository.findById(dto.package_id);
    if (!pkg) {
      this.logger.error('Package not found', { package_id: dto.package_id });
      throw new NotFoundException('Package not found');
    }

    await this.validateTrialPackage(targetUser.id, pkg);

    const payment = this.paymentRepository.create({
      transaction_id: await this.generateTransactionId(),
      user_id: targetUser.id,
      name_in_card: dto.name_in_card || targetUser.name || 'Customer',
      package_id: pkg.id,
      amount: pkg.final_price,
      payment_method: dto.payment_method,
      email: dto.email,
      phone_number: dto.phone_number,
      status: 'pending',
      created_by_admin: adminId,
    });

    const { backendBaseUrl, frontendBaseUrl } = this.buildBaseUrls(req);

    const isCreditCard =
      dto.payment_method === 'credit_card' || dto.payment_method === 'VC';

    const savedPayment = await this.paymentRepository.save(payment);

    const merchantOrderId = `MPODD-${savedPayment.id}`;

    const env = this.configService.get<string>('ENV');

    const mode = env === 'prod' || env === 'production' ? 'prod' : 'sandbox';

    const payload: any = {
      merchantCode: this.configService.get<string>('PAYMENT_REPO_ID'),
      paymentAmount: savedPayment.amount,
      paymentMethod: isCreditCard ? 'VC' : dto.payment_method,
      merchantOrderId,
      paymentRepositoryId: this.configService.get<string>('PAYMENT_REPO_ID'),
      productDetails: pkg.name,
      expiryPeriod: 15,
      mode,
      email: dto.email,
      phoneNumber: dto.phone_number,
      callbackUrl: `${backendBaseUrl}/api/payment/callback/duitku`,
      returnUrl: `${frontendBaseUrl}/payment/success?merchantOrderId=${merchantOrderId}`,
    };

    if (isCreditCard) {
      payload.firstName = dto.name_in_card;
      payload.lastName = '';
    }

    let res;
    try {
      res = await axios.post(
        `${this.configService.get<string>('PAYMENT_BASE_URL')}/api/order/create`,
        payload,
        {
          headers: {
            Token: this.configService.get<string>('PAYMENT_TOKEN'),
            'Content-Type': 'application/json',
          },
        },
      );
    } catch (error) {
      this.logger.error('Duitku request failed', {
        message: error.message,
        response: error.response?.data,
      });
      throw error;
    }

    const result = res.data?.data?.result;
    if (!result) {
      this.logger.error('Invalid Duitku response format', res.data);
      throw new Error('Invalid Duitku response');
    }

    savedPayment.va_number = result.vaNumber || null;
    savedPayment.payment_url = result.paymentUrl || null;
    savedPayment.qr_string = result.qrString || null;

    await this.paymentRepository.save(savedPayment);

    const response = {
      payment_id: savedPayment.id,
      transaction_id: savedPayment.transaction_id,
      amount: savedPayment.amount,
      va_number: result.vaNumber,
      qr_string: result.qrString,
      payment_url: result.paymentUrl,
      status: savedPayment.status,
    };
    return response;
  }

  async createPaymentManualByAdmin(
    adminId: number,
    dto: {
      target_user_id: number;
      package_id: number;
      payment_method: string;
      email: string;
      phone_number: string;
      name_in_card: string;
    },
  ) {
    const admin = await this.userRepository.findById(adminId);
    if (!admin) throw new NotFoundException('Admin not found');

    const targetUser = await this.userRepository.findById(dto.target_user_id);
    if (!targetUser) throw new NotFoundException('Target user not found');

    const pkg = await this.packageRepository.findById(dto.package_id);
    if (!pkg) throw new NotFoundException('Package not found');
    await this.validateTrialPackage(targetUser.id, pkg);
    const payment = this.paymentRepository.create({
      transaction_id: await this.generateTransactionId(),
      user_id: targetUser.id,
      package_id: pkg.id,
      name_in_card: dto.name_in_card || targetUser.name || 'Customer',
      amount: pkg.final_price,
      payment_method: dto.payment_method,
      email: dto.email,
      phone_number: dto.phone_number,
      status: 'success',
      created_by_admin: adminId,
    });

    const savedPayment = await this.paymentRepository.save(payment);

    const invoiceId = await this.generateCredit(savedPayment, pkg);

    return {
      payment_id: savedPayment.id,
      transaction_id: savedPayment.transaction_id,
      amount: savedPayment.amount,
      status: savedPayment.status,
      invoiceId,
    };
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
      // card_number: dto.card_number,
      // card_expired: dto.card_expired,
      // cvv_cvc: dto.cvv_cvc,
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

  async createPaymentDuitku(userId: number, dto: any, req: any) {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    const pkg = await this.packageRepository.findById(dto.package_id);
    if (!pkg) throw new NotFoundException('Package not found');

    await this.validateTrialPackage(userId, pkg);

    const payment = this.paymentRepository.create({
      transaction_id: await this.generateTransactionId(),
      user_id: userId,
      name_in_card: user.name || 'Customer',
      package_id: pkg.id,
      amount: pkg.final_price,
      payment_method: dto.payment_method,
      email: dto.email,
      phone_number: dto.phone_number,
      status: 'pending',
    });

    const { backendBaseUrl, frontendBaseUrl } = this.buildBaseUrls(req);

    const isCreditCard =
      dto.payment_method === 'credit_card' || dto.payment_method === 'VC';

    const savedPayment = await this.paymentRepository.save(payment);
    const merchantOrderId = `MPODD-${savedPayment.id}`;
    const env = this.configService.get<string>('ENV');
    const mode = env === 'prod' || env === 'production' ? 'prod' : 'sandbox';

    const payload: any = {
      merchantCode: this.configService.get<string>('PAYMENT_REPO_ID'),
      paymentAmount: savedPayment.amount,
      paymentMethod: isCreditCard ? 'VC' : dto.payment_method,
      merchantOrderId,
      paymentRepositoryId: this.configService.get<string>('PAYMENT_REPO_ID'),
      productDetails: pkg.name,
      expiryPeriod: 15,
      mode,
      email: dto.email,
      phoneNumber: dto.phone_number,
      callbackUrl: `${backendBaseUrl}/api/payment/callback/duitku`,
      returnUrl: `${frontendBaseUrl}/payment/success?merchantOrderId=${merchantOrderId}`,
    };

    if (isCreditCard) {
      payload.firstName = dto.name_in_card;
      payload.lastName = '';
    }

    const res = await axios.post(
      `${this.configService.get<string>('PAYMENT_BASE_URL')}/api/order/create`,
      payload,
      {
        headers: {
          Token: this.configService.get<string>('PAYMENT_TOKEN'),
          'Content-Type': 'application/json',
        },
      },
    );

    const result = res.data?.data?.result;
    if (!result) throw new Error('Invalid Duitku response');

    savedPayment.va_number = result.vaNumber || null;
    savedPayment.payment_url = result.paymentUrl || null;
    savedPayment.qr_string = result.qrString || null;

    await this.paymentRepository.save(savedPayment);

    return {
      payment_id: savedPayment.id,
      transaction_id: savedPayment.transaction_id,
      amount: savedPayment.amount,
      va_number: result.vaNumber,
      qr_string: result.qrString,
      payment_url: result.paymentUrl,
      status: savedPayment.status,
    };
  }

  async callback(payload: any) {
    const rawOrderId = payload.merchantOrderId;

    if (!rawOrderId) {
      return { status: false };
    }

    const paymentId = Number(String(rawOrderId).replace('MPODD-', ''));

    const payment = await this.paymentRepository.findById(paymentId);

    if (!payment) {
      return { status: false, message: 'Payment not found' };
    }

    if (payment.status === 'success') {
      return { status: true, message: 'Already processed' };
    }

    if (payload.resultCode === '00') {
      payment.status = 'success';
      await this.paymentRepository.save(payment);

      const pkg = await this.packageRepository.findById(payment.package_id);

      if (!pkg) throw new NotFoundException('Package not found');

      await this.generateCredit(payment, pkg);
    } else {
      payment.status = 'failed';
      await this.paymentRepository.save(payment);
    }

    return { status: true };
  }

  private async generateCredit(
    payment: PaymentEntity,
    pkg: PackageEntity,
  ): Promise<number> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const lockedPackage = await queryRunner.manager
        .createQueryBuilder(PackageEntity, 'p')
        .setLock('pessimistic_write')
        .where('p.id = :id', { id: pkg.id })
        .getOne();

      if (!lockedPackage) {
        throw new Error('Package not found (locked)');
      }

      const expiredDate = new Date();
      expiredDate.setDate(expiredDate.getDate() + (pkg.validity || 30));
      const isUnlimited = pkg.creditScheme === CreditScheme.UNLIMITED;

      const credit = queryRunner.manager.create(CreditEntity, {
        user_id: payment.user_id,
        package_id: pkg.id,

        remaining_credit: isUnlimited ? 0 : pkg.credit,
        total_credit: isUnlimited ? 0 : pkg.credit,

        is_active: false,
        activated_at: undefined,
        expired_at: undefined,

        payment_id: payment.id,
      });

      const savedCredit = await queryRunner.manager.save(credit);

      await queryRunner.manager
        .createQueryBuilder()
        .update(PackageEntity)
        .set({
          totalSold: () => 'total_sold + 1',
          revenue: () => `revenue + ${payment.amount}`,
        })
        .where('id = :id', { id: pkg.id })
        .execute();

      const activity = queryRunner.manager.create(CreditActivityEntity, {
        activity_type: 'purchase',
        credit_change: pkg.credit,
        credit: { id: savedCredit.id },
        user: { id: payment.user_id },
        payment: { id: payment.id },
        package: { id: pkg.id },
      });

      await queryRunner.manager.save(activity);
      const invoice = queryRunner.manager.create(InvoiceEntity, {
        invoiceNumber: `INV-${Date.now()}`,
        paymentID: payment.id,
        currency: 'IDR',
        subTotal: payment.amount,
        discount: 0,
        total: payment.amount,
        status: 'paid',
        productName: pkg.name,
        nameUser: payment.name_in_card,
        emailUser: payment.email,
        phoneNumberUser: payment.phone_number,
        quantityProduct: 1,
        unitPriceProduct: payment.amount,
        totalPriceProduct: payment.amount,
      });

      const savedInvoice = await queryRunner.manager.save(invoice);

      await queryRunner.commitTransaction();

      return savedInvoice.id;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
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

  // async expirePendingPayments(): Promise<void> {
  //   const payments = await this.paymentRepository.markCompletedBefore();
  //   const now = new Date();

  //   for (const payment of payments) {
  //     if (payment.status === 'pending') {
  //       const createdAt = new Date(payment.created_at);
  //       const diffMinutes = (now.getTime() - createdAt.getTime()) / 1000 / 60;

  //       if (diffMinutes > 30) {
  //         payment.status = 'failed';
  //         await this.paymentRepository.save(payment);
  //         this.logger.log(
  //           `Payment ${payment.transaction_id} expired and marked as failed`,
  //         );
  //       }
  //     }
  //   }
  // }

  // @Cron(CronExpression.EVERY_5_MINUTES)
  // handleCron() {
  //   this.logger.log('Running cron job: expire pending payments');
  //   this.expirePendingPayments();
  // }
 async getTodayTotal(): Promise<number> {
  const result = await this.dataSource
    .getRepository(PaymentEntity)
    .createQueryBuilder('p')
    .select('SUM(p.amount)', 'total')
    .where('DATE(p.created_at) = CURDATE()')
    .andWhere('p.status = :status', { status: 'success' })
    .getRawOne();

  return Number(result?.total) || 0;
}async getTodayByMethod(): Promise<any[]> {
  return this.dataSource
    .getRepository(PaymentEntity)
    .createQueryBuilder('p')
    .select('p.payment_method', 'payment_method')
    .addSelect('SUM(p.amount)', 'total')
    .where('DATE(p.created_at) = CURDATE()')
    .andWhere('p.status = :status', { status: 'success' })
    .groupBy('p.payment_method')
    .getRawMany();
}

// async sendDailyReport() {
//   const total = await this.getTodayTotal();
//   const byMethod = await this.getTodayByMethod();

//   await this.paymentCronService.handleDailyReport(total, byMethod);
// }

private readonly transporter = nodemailer.createTransport({
  host: process.env.HOST_EMAIL,
  port: Number(process.env.PORT_SMTP),
  secure: true,
  auth: {
    user: process.env.USERNAME_EMAIL,
    pass: process.env.PASSWORD_EMAIL,
  },
  tls: { rejectUnauthorized: false },
  logger: true,
  debug: true,
});

  // @Cron('* * * * *') 
  async handleDailyReport() {
    try {
      const summary = await this.paymentRepository.getTodaySummary(); 
      await this.sendEmail(summary.total, summary.byMethod);
    } catch (error) {
      this.logger.error(error);
    }
  }

  private async sendEmail(total: number, byMethod: any[]) {
    console.log('Masuk sendEmail');

    // const transporter = nodemailer.createTransport({
    //   host: process.env.HOST_EMAIL,
    //   port: Number(process.env.PORT_SMTP),
    //   secure: false, 
    //   auth: {
    //     user: process.env.USERNAME_EMAIL,
    //     pass: process.env.PASSWORD_EMAIL,
    //   },
    //   tls: { rejectUnauthorized: false },
    // });

    console.log('Verify SMTP...');
    await this.transporter.verify();
    console.log('SMTP VERIFIED');

    const methodList = byMethod
      ?.map(
        (m) =>
          `<li><b>${m.payment_method?.toUpperCase()}</b>: Rp ${m.total?.toLocaleString(
            'id-ID',
          )}</li>`,
      )
      .join('') || '<li>Tidak ada data</li>';

    console.log('Kirim email sekarang...');

    await this.transporter.sendMail({
      from: `"Mira Pilates System" <${process.env.USERNAME_EMAIL}>`,
      to: 'rizkimuhamad953@gmail.com',
      subject: 'Daily Payment Report',
      html: `
        <h2>Laporan Pendapatan Hari Ini</h2>
        <p><b>Total:</b> Rp ${total?.toLocaleString('id-ID')}</p>
        <h3>Breakdown Pembayaran:</h3>
        <ul>${methodList}</ul>
      `,
    });

    console.log('sendMail SUCCESS');
  }
}
