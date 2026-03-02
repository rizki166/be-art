import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { PaymentEntity } from '../../domain/model/entities/payment_entity';
import { PaymentRepository } from '../../domain/repository/payment_repository';
import dayjs from 'dayjs';

@Injectable()
export class PaymentRepositoryImpl implements PaymentRepository {
  constructor(
    @InjectRepository(PaymentEntity)
    private readonly repo: Repository<PaymentEntity>,
  ) {}

  findAll(): Promise<PaymentEntity[]> {
    return this.repo.find({
      relations: ['package', 'user'],
      order: {
        created_at: 'DESC',
      },
    });
  }

  findById(id: number): Promise<PaymentEntity | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['package', 'user'],
    });
  }

  findByName(name: string): Promise<PaymentEntity | null> {
    return this.repo.findOne({ where: { transaction_id: name } });
  }

  create(data: Partial<PaymentEntity>): PaymentEntity {
    return this.repo.create(data);
  }

  save(data: PaymentEntity): Promise<PaymentEntity> {
    return this.repo.save(data);
  }
  findByUserid(userId: number) {
    return this.repo
      .createQueryBuilder('payment')
      .leftJoin('payment.package', 'package')
      .select([
        'payment.id',
        'payment.transaction_id',
        'payment.user_id',
        'payment.package_id',
        'payment.amount',
        'payment.status',
        'payment.payment_method',
        'payment.created_at',

        'package.name',
        'package.price',
        'package.final_price',
      ])
      .where('payment.user_id = :userId', { userId })
      .getMany();
  }

  async findByTransactionId(
    transactionId: string,
  ): Promise<PaymentEntity | null> {
    return this.repo.findOne({
      where: { transaction_id: transactionId },
    });
  }
  update(data: PaymentEntity, id: number): Promise<PaymentEntity | null> {
    return this.repo.save({ ...data, id });
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete(id);
  }
  async findAllWithPackage(): Promise<PaymentEntity[]> {
    return this.repo.find({
      relations: ['package', 'user'],
    });
  }
  async totalspentByUser(userId: number): Promise<number> {
    const result = await this.repo
      .createQueryBuilder('payment')
      .select('SUM(payment.amount)', 'total')
      .where('payment.user_id = :userId', { userId })
      .andWhere('payment.status = :status', { status: 'success' })
      .getRawOne();

    return Number(result?.total ?? 0);
  }
  async findSuccessfulTrialByUser(
    userId: number,
    packageId: number,
  ): Promise<PaymentEntity | null> {
    return this.repo
      .createQueryBuilder('p')
      .innerJoin('p.package', 'pkg')
      .where('p.user_id = :userId', { userId })
      .andWhere('p.package_id = :packageId', { packageId })
      .andWhere('p.status = :status', { status: 'success' })
      .andWhere('pkg.is_trial = true')
      .getOne();
  }

  // async markCompletedBefore(): Promise<void> {
  //   await this.repo
  //     .createQueryBuilder()
  //     .update(PaymentEntity)
  //     .set({ status: 'success' })
  //     .where('status = :status', { status: 'pending' })
  //     .andWhere('created_at < :date', { date: new Date() })
  //     .execute();
  // }
  async findLatestByDate(date: string): Promise<PaymentEntity | null> {
  const start = dayjs(date).startOf('day').toDate();
  const end = dayjs(date).endOf('day').toDate();

  return this.repo.findOne({
    where: {
      created_at: Between(start, end),
    },
    order: {
      created_at: 'DESC',
    },
  });
}

async getTodaySummary() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalResult = await this.repo
    .createQueryBuilder('p')
    .select('SUM(p.amount)', 'total')
    .where('p.status = :status', { status: 'success' })
    .andWhere('p.created_at >= :today', { today })
    .getRawOne();

  const byMethod = await this.repo
    .createQueryBuilder('p')
    .select('p.payment_method', 'payment_method')
    .addSelect('SUM(p.amount)', 'total')
    .where('p.status = :status', { status: 'success' })
    .andWhere('p.created_at >= :today', { today })
    .groupBy('p.payment_method')
    .getRawMany();

  return {
    total: Number(totalResult?.total || 0),
    byMethod: byMethod.map((item) => ({
      payment_method: item.payment_method,
      total: Number(item.total),
    })),
  };
}
  }

