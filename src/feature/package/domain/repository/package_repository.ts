import { PackageEntity } from '../model/entities/package_entity';
import { PackageRequest } from '../model/request/package_request';
import { MemberPackageResponse, PackageResponse } from '../model/response/package_response';

export const PACKAGE_REPOSITORY = 'PACKAGE_REPOSITORY';

export interface PackageRepository {
  findAll(): Promise<PackageEntity[]>;
  findById(id: number): Promise<PackageEntity | null>;
  findByName(name: string): Promise<PackageEntity | null>;
  create(data: PackageRequest): Promise<PackageEntity | null>;
  update(data: PackageRequest, id: number): Promise<PackageEntity | null>;
  removeById(id: number): Promise<void>;
  save(entity: PackageEntity): Promise<PackageEntity>;
  findMemberPackages(userId: number): Promise<MemberPackageResponse[]>;
  // toResponse(entity: PackageEntity): PackageResponse;
}
