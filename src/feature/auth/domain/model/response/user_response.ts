import { UserStatus } from '../entities/enum';
import { UserEntity } from '../entities/user_entity';
import { UserRole } from '../enum/user_role';

export class UserResponse {
  id?: number;
  name?: string;
  email?: string;

  isActive?: string;
  last_activity?: Date;
  image?: string;
  role: UserRole;
  phone?: string;
  gender?: string;
  signature?: string;
  date_of_birth?: Date;
  address?: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
  reset_password_token?: string;
  reset_password_expired_at?: Date;
  totalCredit?: number;
  remainingCredit?: number;
  totalSpent?: number;

  constructor(
    id?: number,
    name?: string,
    email?: string,
    isActive?: string,
    last_activity?: Date,
    image?: string,
    role?: UserRole,
    phone?: string,
    gender?: string,
    signature?: string,
    date_of_birth?: Date,
    address?: string,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date,
    reset_password_token?: string,
    reset_password_expired_at?: Date,
    totalCredit?: number,
    remainingCredit?: number,
    totalSpent?: number,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;

    this.isActive = isActive ?? UserStatus.INACTIVE;
    this.last_activity = last_activity;
    this.image = image;
    this.role = role ?? UserRole.USER;

    this.phone = phone;
    this.gender = gender;
    this.signature = signature;
    this.date_of_birth = date_of_birth;
    this.address = address;

    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.deletedAt = deletedAt;
    this.reset_password_token = reset_password_token;
    this.reset_password_expired_at = reset_password_expired_at;

    this.totalCredit = totalCredit;
    this.remainingCredit = remainingCredit;
    this.totalSpent = totalSpent;
  }

  static convertFromEntity(user: UserEntity | null): UserResponse | null {
    if (!user) return null;

    return new UserResponse(
      user.id,
      user.name,
      user.email,
      user.isActive,
      user.last_activity,
      user.image,
      user.role as UserRole,
      user.phone,
      user.gender,
      user.signature,
      user.date_of_birth,
      user.address,

      user.createdAt,
      user.updatedAt,
      user.deletedAt,
    );
  }

  static convertListFromEntities(users: UserEntity[]): UserResponse[] {
    return users.map((user) => this.convertFromEntity(user)!);
  }

  get toMap(): Record<string, any> {
    return {
      id: this.id ?? null,
      name: this.name ?? null,
      email: this.email ?? null,
      isActive: this.isActive ?? null,
      last_activity: this.last_activity ?? null,
      image: this.image ?? null,
      role: this.role,
      phone: this.phone ?? null,
      gender: this.gender ?? null,
      date_of_birth: this.date_of_birth ?? null,
      address: this.address ?? null,
      signature: this.signature ?? null,
      createdAt: this.createdAt ?? null,
      updatedAt: this.updatedAt ?? null,
      deletedAt: this.deletedAt ?? null,
      reset_password_token: this.reset_password_token ?? null,
      reset_password_expired_at: this.reset_password_expired_at ?? null,
      totalCredit: this.totalCredit ?? 0,
      remainingCredit: this.remainingCredit ?? 0,
      totalSpent: this.totalSpent ?? 0,
    };
  }
}
