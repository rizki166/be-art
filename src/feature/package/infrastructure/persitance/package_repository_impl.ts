import { InjectRepository } from '@nestjs/typeorm';
import { PackageEntity } from '../../domain/model/entities/package_entity';
import { PackageRepository } from '../../domain/repository/package_repository';
import { Injectable } from '@nestjs/common';
import { getEntityManager } from 'src/shared/provider/transaction_provider';
import { Repository } from 'typeorm';
import { MemberPackageResponse } from '../../domain/model/response/package_response';
import { PaymentEntity } from 'src/feature/payment/domain/model/entities/payment_entity';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';

@Injectable()
export class PackageRepositoryImpl implements PackageRepository {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly baseRepo: Repository<PackageEntity>,
    @InjectRepository(PaymentEntity)
    private paymentRepo: Repository<PaymentEntity>,

    @InjectRepository(CreditEntity)
    private creditRepo: Repository<CreditEntity>,
  ) {}

  private get repo(): Repository<PackageEntity> {
    const manager = getEntityManager(this.baseRepo.manager);
    return manager.getRepository(PackageEntity);
  }

  async findAll(): Promise<PackageEntity[]> {
    return this.repo.find();
  }

  async findById(id: number): Promise<PackageEntity | null> {
    return this.repo.findOneBy({ id });
  }

  async findByName(name: string): Promise<PackageEntity | null> {
    return this.repo.findOneBy({ name });
  }

  async create(data: PackageEntity): Promise<PackageEntity | null> {
    return this.repo.save(data);
  }

  async update(data: PackageEntity, id: number): Promise<PackageEntity | null> {
    return this.repo.save({ ...data, id });
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete(id);
  }
  async save(entity: PackageEntity): Promise<PackageEntity> {
    return this.repo.save(entity);
  }
  async findMemberPackages(userId: number) {
    const payments = await this.paymentRepo.find({
      where: {
        user_id: userId,
        status: 'success',
      },
      relations: ['package'],
      order: { created_at: 'DESC' }, 
    });

    if (!payments.length) return []; 

    const now = new Date(); 
    const packageMap = new Map<number, MemberPackageResponse>(); // Map untuk menyimpan paket yang sudah diproses

    for (const payment of payments) {
      const credits = await this.creditRepo.find({
        where: {
          user_id: userId,
          package: { id: payment.package_id },
        },
        order: { expired_at: 'DESC' }, 
      });

      if (!credits.length) continue;

      const totalCredit = credits.reduce((sum, c) => sum + c.total_credit, 0);
      const remainingCredit = credits.reduce(
        (sum, c) => sum + c.remaining_credit,
        0,
      );

      const latestExpired = credits[0].expired_at;

      if (!packageMap.has(payment.package.id)) {
        packageMap.set(payment.package.id, {
          package_id: payment.package.id,
          package_name: payment.package.name,
          credit: payment.package.credit,
          validity: payment.package.validity,
          total_credit: totalCredit,
          remaining_credit: remainingCredit,
          price: payment.package.price,
          discount: payment.package.discount,
          discount_type: payment.package.discount_type,
          final_price: payment.package.final_price,
          expired_at: latestExpired,
          status:
            latestExpired > now && remainingCredit > 0 ? 'ACTIVE' : 'EXPIRED', // Tentukan status berdasarkan expired_at dan remaining_credit
        });
      } else {
        const existing = packageMap.get(payment.package.id)!;
        existing.total_credit = totalCredit;
        existing.remaining_credit = remainingCredit;
        existing.expired_at = latestExpired;
        existing.status =
          latestExpired > now && remainingCredit > 0 ? 'ACTIVE' : 'EXPIRED'; // Perbarui status jika perlu
      }
    }

    return Array.from(packageMap.values());
  }
}
