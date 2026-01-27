import { InjectRepository } from '@nestjs/typeorm';
import {
  CreditScheme,
  PackageEntity,
} from '../../domain/model/entities/package_entity';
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
  // ambil semua credit user, termasuk relasi package
  const credits = await this.creditRepo.find({
    where: { user_id: userId },
    relations: ['package'],
    order: { expired_at: 'DESC' },
  });

  if (!credits.length) return [];

  const now = new Date();
  const packages: MemberPackageResponse[] = [];

  // group by package_id
  const groupedCredits = new Map<number, CreditEntity[]>();

  for (const credit of credits) {
    const pkgId = credit.package_id;
    if (!pkgId) continue;

    if (!groupedCredits.has(pkgId)) {
      groupedCredits.set(pkgId, []);
    }

    groupedCredits.get(pkgId)!.push(credit);
  }

  // proses per package
  for (const [pkgId, pkgCredits] of groupedCredits) {
    const latestCredit = pkgCredits[0]; // expired_at sudah DESC
    const pkg = latestCredit.package;

    const totalCredit = pkgCredits.reduce((sum, c) => sum + c.total_credit, 0);
    const remainingCredit = pkgCredits.reduce(
      (sum, c) => sum + c.remaining_credit,
      0,
    );
    const latestExpired = latestCredit.expired_at;

    const isUnlimited = pkg.creditScheme === CreditScheme.UNLIMITED;

    const isActive =
      latestExpired > now && (isUnlimited ? true : remainingCredit > 0);

    packages.push({
      package_id: pkg.id,
      package_name: pkg.name,
      credit: totalCredit,
      validity: pkg.validity,
      total_credit: totalCredit,
      remaining_credit: remainingCredit,
      price: pkg.price,
      discount: pkg.discount,
      discount_type: pkg.discount_type,
      final_price: pkg.final_price,
      expired_at: latestExpired,
      is_trial: pkg.is_trial,
      typePackage: pkg.typePackage,
      instructorLevel: pkg.instructorLevel,
      description: pkg.description,
      creditScheme: pkg.creditScheme,
      status: isActive ? 'ACTIVE' : 'EXPIRED',
    });
  }

  return packages;
}

}
