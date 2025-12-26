import { Inject, Injectable } from '@nestjs/common';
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
  getPackages() {
    return this.packageRepository.findAll();
  }
  getPackageById(id: number) {
    return this.packageRepository.findById(id);
  }
  createPackage(data: PackageRequest) {
    return this.packageRepository.create(data);
  }
  updatePackage(data: PackageRequest, id: number) {
    return this.packageRepository.update(data, id);
  }
  deletePackage(id: number) {
    return this.packageRepository.removeById(id);
  }
  async getMemberPackages(userId: number) {
    const packages = await this.packageRepository.findMemberPackages(userId);

    return {
      active: packages.filter((p) => p.status === 'ACTIVE'),
      expired: packages.filter((p) => p.status === 'EXPIRED'),
    };
  }
}
