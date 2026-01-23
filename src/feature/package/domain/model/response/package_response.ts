import { PackageEntity } from '../entities/package_entity';

export class PackageResponse {
  id: number | null;
  name: string | null;
  validity: number | null;
  totalSold: number | null;
  revenue: number | null;
  credit: number | null;
  discount: number | null;
  price: number | null;
  discount_type: string | null;
  final_price: number | null;
  instructorLevel: string | null;
  status: string | null;
  active_package_member: number | null;
  expired_package_member: number | null;
  description: string | null;
  typePackage: string | null;
  is_trial: boolean | null;
  creditScheme: string | null;
  created_at: Date | null;
  updated_at: Date | null;

  constructor(
    id: number | null,
    name: string | null,
    validity: number | null,
    totalSold: number | null,
    revenue: number | null,
    credit: number | null,
    discount: number | null,
    price: number | null,
    discount_type: string | null,
    final_price: number | null,
    status: string | null,
    instructorLevel: string | null,
    typePackage: string | null,
    description: string | null,
    is_trial: boolean | null,
    creditScheme: string | null,
    active_package_member: number | null,
    expired_package_member: number | null,
    created_at: Date | null,
    updated_at: Date | null,
  ) {
    this.id = id;
    this.name = name;
    this.validity = validity;
    this.totalSold = totalSold;
    this.revenue = revenue;
    this.credit = credit;
    this.discount = discount;
    this.price = price;
    this.discount_type = discount_type;
    this.final_price = final_price;
    this.status = status;
    this.typePackage = typePackage;
    this.description = description;
    this.instructorLevel = instructorLevel;
    this.is_trial = is_trial;
    this.creditScheme = creditScheme;
    this.active_package_member = this.active_package_member;
    this.expired_package_member = expired_package_member;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }

  static convertFromEntity(
    entity: PackageEntity | null,
  ): PackageResponse | null {
    if (!entity) return null;
    return new PackageResponse(
      entity.id,
      entity.name,
      entity.validity,
      entity.totalSold,
      Number(entity.revenue),
      entity.credit,
      Number(entity.discount),
      Number(entity.price),
      entity.discount_type,
      Number(entity.final_price),
      entity.status,
      entity.typePackage,
      entity.instructorLevel,
      entity.description,
      entity.is_trial,
      entity.creditScheme,
      entity.active_package_member,
      entity.expired_package_member,
      entity.created_at,
      entity.updated_at,
    );
  }

  static convertListFromEntities(entities: PackageEntity[]): PackageResponse[] {
    return entities.map((entity) => this.convertFromEntity(entity)!);
  }

  get toMap(): Record<string, any> {
    return {
      id: this.id,
      name: this.name,
      validity: this.validity,
      totalSold: this.totalSold,
      revenue: this.revenue,
      credit: this.credit,
      discount: this.discount,
      price: this.price,
      discount_type: this.discount_type,
      final_price: this.final_price,
      status: this.status,
      instructor_level: this.instructorLevel,
      active_package_member: this.active_package_member,
      expired_package_member: this.expired_package_member,
      typePackage: this.typePackage,
      description: this.description,
      creditScheme: this.creditScheme,
      createdAt: this.created_at,
      updatedAt: this.updated_at,
    };
  }

  static fromMap(pkg: any): PackageResponse {
    return new PackageResponse(
      pkg.id,
      pkg.name,
      pkg.validity,
      pkg.totalSold,
      pkg.revenue,
      pkg.credit,
      pkg.discount,
      pkg.price,
      pkg.discount_type,
      pkg.final_price,
      pkg.status,
      pkg.instructorLevel,
      pkg.typePackage,
      pkg.description,
      pkg.is_trial,
      pkg.creditScheme,
      pkg.activePackageMember,
      pkg.expiredPackageMember,
      pkg.createdAt,
      pkg.updatedAt,
    );
  }
}
export interface MemberPackageResponse {
  package_id: number;
  package_name: string;
  credit: number;
  validity: number;
  total_credit: number;
  price: number;
  discount: number;
  discount_type: 'PERCENT' | 'NOMINAL';
  final_price: number;
  remaining_credit: number;
  expired_at: Date;
  is_trial: boolean | null;
  status: 'ACTIVE' | 'EXPIRED';
  instructorLevel: string;
  typePackage: string;
  description: string | null;
  creditScheme: string | null;
}
