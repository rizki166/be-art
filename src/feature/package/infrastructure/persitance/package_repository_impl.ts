import { InjectRepository } from '@nestjs/typeorm';
import { PackageEntity } from '../../domain/model/entities/package_entity';
import { PackageRepository } from '../../domain/repository/package_repository';
import { Injectable } from '@nestjs/common';
import { getEntityManager } from 'src/shared/provider/transaction_provider';
import { In, Repository } from 'typeorm';
import { MemberPackageResponse } from '../../domain/model/response/package_response';
import { PaymentEntity } from 'src/feature/payment/domain/model/entities/payment_entity';
import { CreditEntity } from 'src/feature/credits/domain/model/entities/credits_entity';
import { ClassEntityPackage } from 'src/feature/class/domain/entities/class.entity';
import { PackageRequest } from '../../domain/model/request/package_request';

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
    return this.repo.find({
      relations: ['allowedClasses'],
      order: {
        created_at: 'DESC',
      },
    });
  }

  async findById(id: number): Promise<PackageEntity | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['allowedClasses'],
    });
  }

  async findByName(name: string): Promise<PackageEntity | null> {
    return this.repo.findOneBy({ name });
  }

  async create(data: PackageRequest): Promise<PackageEntity | null> {
    const { allowedClassIds, ...packageData } = data;

    const newPackage = this.repo.create(packageData);

    if (allowedClassIds && allowedClassIds.length > 0) {
      const classes = await this.repo.manager.find(ClassEntityPackage, {
        where: { id: In(allowedClassIds) },
      });

      newPackage.allowedClasses = classes;
    }

    return this.repo.save(newPackage);
  }

  async update(
    data: PackageRequest,
    id: number,
  ): Promise<PackageEntity | null> {
    const { allowedClassIds, ...packageData } = data;

    const existing = await this.repo.findOne({
      where: { id },
      relations: ['allowedClasses'],
    });

    if (!existing) return null;

    Object.assign(existing, packageData);

    if (allowedClassIds && allowedClassIds.length > 0) {
      const classes = await this.repo.manager.find(ClassEntityPackage, {
        where: { id: In(allowedClassIds) },
      });
      existing.allowedClasses = classes;
    }

    return this.repo.save(existing);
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
    const packages: MemberPackageResponse[] = [];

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

      packages.push({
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
        is_trial: payment.package.is_trial,
        typePackage: payment.package.typePackage,
        instructorLevel: payment.package.instructorLevel,
        description: payment.package.description,
        creditScheme: payment.package.creditScheme,
        status:
          latestExpired > now && remainingCredit > 0 ? 'ACTIVE' : 'EXPIRED',
      });
    }

    return packages;
  }
}
