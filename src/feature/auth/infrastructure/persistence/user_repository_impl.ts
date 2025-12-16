import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserEntity } from '../../domain/model/entities/user_entity';
import { UserRepository } from '../../domain/repository/user_repository';
import { RegisterUserRequest } from '../../domain/model/request/register_user_request';
import * as bcrypt from 'bcrypt';
import { UserRole } from '../../domain/model/enum/user_role';
import { getEntityManager } from '../../../../shared/provider/transaction_provider';
import { CurrentUserProvider } from '../../../../shared/provider/current_user_provider';
import { UserResponse } from '../../domain/model/response/user_response';

@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly baseRepo: Repository<UserEntity>,
    private readonly currentUser: CurrentUserProvider,
  ) {}

  private get repo(): Repository<UserEntity> {
    const manager = getEntityManager(this.baseRepo.manager);
    return manager.getRepository(UserEntity);
  }
  k;

  findMe(): UserResponse | null {
    return this.currentUser.user;
  }
  findByEmail(email: string): Promise<UserEntity | null> {
    return this.repo.findOne({ where: { email } });
  }

  async findAllUsersWithCreditsAndPayments(): Promise<UserEntity[]> {
    return this.repo.find({
      relations: ['credits', 'payments'],
      where: { isActive: true },
    });
  }

  async findById(id: number): Promise<UserEntity | null> {
    console.log(`Finding user with ID: ${id}`); // Log ID yang diterima
    if (!id) {
      console.error('Invalid ID passed to findById');
      throw new Error('Invalid ID');
    }

    const user = await this.repo.findOne({ where: { id } });
    if (!user) {
      console.error(`User with ID: ${id} not found`);
      return null;
    }

    console.log(`Found user: ${JSON.stringify(user)}`);
    return user;
  }
  async findUserByIdWithCreditsAndPayments(
    id: number,
  ): Promise<UserEntity | null> {
    return this.repo.findOne({
      where: { id },
      relations: ['credits', 'payments'],
    });
  }

  async findAll(): Promise<UserEntity[]> {
    return this.repo.find();
  }

  async create(data: RegisterUserRequest): Promise<UserEntity> {
    const hashed = await bcrypt.hash(data.password, 10);
    return this.repo.save({
      ...data,
      password: hashed,
      role: data.role ?? UserRole.USER,
    });
  }

  async update(data: RegisterUserRequest, id: number): Promise<UserEntity> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User not found');

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    Object.assign(user, data);
    return this.repo.save(user);
  }

  async removeById(id: number): Promise<void> {
    await this.repo.softDelete(id);
  }

  async save(data: UserEntity): Promise<UserEntity> {
    return this.repo.save(data);
  }
}
