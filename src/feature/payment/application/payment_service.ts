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

@Injectable()
export class PaymentService {
  constructor(
    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepository: PaymentRepository,

    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepository: CreditsRepository,

    @Inject(PACKAGE_REPOSITORY)
    private readonly packageRepository: PackageRepository,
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

    const saved = await this.paymentRepository.save(payment);

    if (saved.status === 'success') {
      const existingActive = await this.creditRepository.findByUserActive(
        userId,
        pkg.id,
      );

      console.log('user na', userId);
      console.log('package id', pkg.id);
      console.log('existingActive', existingActive);

      pkg.totalSold = (pkg.totalSold || 0) + 1;
      pkg.revenue = (pkg.revenue || 0) + pkg.price;

      if (!existingActive) {
        console.log(
          'User is new active member, incrementing active_package_member',
        );
        pkg.active_package_member = (pkg.active_package_member || 0) + 1;
      } else {
        console.log(
          'User already has active credit, active_package_member not incremented',
        );
      }

      const expiredDate = new Date();
      expiredDate.setDate(expiredDate.getDate() + pkg.validity);

      const userCredit = this.creditRepository.create({
        user_id: userId,
        package_id: pkg.id,
        total_credit: pkg.credit,
        time_ago: new Date(),
        expired_at: expiredDate,
        created_at: new Date(),
      });

      await Promise.all([
        this.packageRepository.save(pkg),
        this.creditRepository.save(userCredit),
      ]);
    }

    return new PaymentResponse(saved);
  }

  async removeById(id: number): Promise<void> {
    await this.paymentRepository.removeById(id);
  }
  async update(data: PaymentEntity, id: number): Promise<PaymentEntity | null> {
    return this.paymentRepository.update(data, id);
  }
}
