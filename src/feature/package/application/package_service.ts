import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  PACKAGE_REPOSITORY,
  PackageRepository,
} from '../domain/repository/package_repository';
import { PackageRequest } from '../domain/model/request/package_request';

@Injectable()
export class PackageService {
  constructor(
    @Inject(PACKAGE_REPOSITORY)
    private packageRepository: PackageRepository,
  ) {}

  private calculateFinalPrice(
    price: number,
    discount: number,
    discount_type: 'PERCENT' | 'NOMINAL',
  ): number {
    if (!discount || discount <= 0) return price;

    let finalPrice = price;

    if (discount_type === 'PERCENT') {
      finalPrice = price - (price * discount) / 100;
    }

    if (discount_type === 'NOMINAL') {
      finalPrice = price - discount;
    }

    return Math.max(Math.round(finalPrice), 0);
  }

  async getPackages() {
    const packages = await this.packageRepository.findAll();

    return (
      packages
        // .filter((p) => p.status === 'ACTIVE')
        .map((p) => ({
          ...p,
          final_price: this.calculateFinalPrice(
            p.price,
            p.discount,
            p.discount_type,
          ),
        }))
    );
  }
  async getPackagesActive() {
    const packages = await this.packageRepository.findAll();
    return packages
      .filter((p) => p.status === 'ACTIVE')
      .map((p) => ({
        ...p,
        final_price: this.calculateFinalPrice(
          p.price,
          p.discount,
          p.discount_type,
        ),
      }));
  }

  async getPackageInactive() {
    const packages = await this.packageRepository.findAll();
    return packages
      .filter((p) => p.status === 'INACTIVE')
      .map((p) => ({
        ...p,
        final_price: this.calculateFinalPrice(
          p.price,
          p.discount,
          p.discount_type,
        ),
      }));
  }
  async getPackageById(id: number) {
    const pkg = await this.packageRepository.findById(id);

    if (!pkg) {
      throw new NotFoundException('Package not found');
    }

    return {
      ...pkg,
      final_price: this.calculateFinalPrice(
        pkg.price,
        pkg.discount,
        pkg.discount_type,
      ),
    };
  }

  async createPackage(data: PackageRequest) {
    return this.packageRepository.create(data);
  }

  async updatePackage(data: PackageRequest, id: number) {
    return this.packageRepository.update(data, id);
  }

  async deletePackage(id: number) {
    return this.packageRepository.removeById(id);
  }

  async getMemberPackages(userId: number) {
    const packages = await this.packageRepository.findMemberPackages(userId);

    const mappedPackages = packages.map((p) => ({
      ...p,
      final_price: this.calculateFinalPrice(
        p.price,
        p.discount,
        p.discount_type,
      ),
    }));

    return {
      active: mappedPackages.filter((p) => p.status === 'ACTIVE'),
      expired: mappedPackages.filter((p) => p.status === 'EXPIRED'),
    };
  }
}
