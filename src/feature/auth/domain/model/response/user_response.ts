import { UserEntity } from '../entities/user_entity';
import { UserRole } from '../enum/user_role';

export class UserResponse {
  id?: number;
  name?: string;
  email?: string;
  username?: string;
  password?: string;
  role?: UserRole;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;

  constructor(
    id?: number,
    name?: string,
    email?: string,
    username?: string,
    password?: string,
    role?: UserRole,
    isActive?: boolean,
    createdAt?: Date,
    updatedAt?: Date,
    deletedAt?: Date,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.username = username;
    this.password = password;
    this.role = role;
    this.isActive = isActive;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.deletedAt = deletedAt;
  }

  static convertFromEntity(user: UserEntity | null): UserResponse | null {
    if (!user) return null;
    return new UserResponse(
      user.id,
      user.name,
      user.email,
      user.username,
      user.password,
      UserRole.fromString(user.role),
      user.isActive,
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
      username: this.username ?? null,
      password: this.password ?? null,
      role: this.role ?? null,
      isActive: this.isActive ?? null,
      createdAt: this.createdAt ?? null,
      updatedAt: this.updatedAt ?? null,
      deletedAt: this.deletedAt ?? null,
    };
  }
}
