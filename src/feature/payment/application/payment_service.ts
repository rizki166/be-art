import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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

@Injectable()
export class PaymentService {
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

  async createPayment(
    userId: number,
    dto: CreatePaymentRequest,
  ): Promise<PaymentResponse> {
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

    if (savedPayment.status !== 'success') {
      return new PaymentResponse(savedPayment);
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const existingActive = await this.creditRepository.findByUserActive(
        userId,
        pkg.id,
      );

      pkg.totalSold = (pkg.totalSold || 0) + 1;
      pkg.revenue = (pkg.revenue || 0) + pkg.price;

      if (!existingActive) {
        pkg.active_package_member = (pkg.active_package_member || 0) + 1;
      }

      const expiredDate = new Date();
      expiredDate.setDate(expiredDate.getDate() + (pkg.validity || 30));

      const credit = queryRunner.manager.getRepository(CreditEntity).create({
        user_id: userId,
        package_id: pkg.id,
        remaining_credit: pkg.credit || 0,
        total_credit: pkg.credit || 0,
        expired_at: expiredDate,
        time_ago: new Date(),
        payment_id: savedPayment.id,
      });

      const savedCredit = await queryRunner.manager
        .getRepository(CreditEntity)
        .save(credit);

      const activity = queryRunner.manager
        .getRepository(CreditActivityEntity)
        .create({
          activity_type: 'purchase', 
          credit_change: pkg.credit || 0,

          credit: {
            id: savedCredit.id,
          },

          user: {
            id: userId,
          },

          payment: {
            id: savedPayment.id,
          },

          package: {
            id: pkg.id,
          },
        });

      await queryRunner.manager
        .getRepository(CreditActivityEntity)
        .save(activity);

      await queryRunner.manager.getRepository(PackageEntity).save(pkg);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error(error);
      throw new Error('Failed to create payment');
    } finally {
      await queryRunner.release();
    }

    return new PaymentResponse(savedPayment);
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
}
