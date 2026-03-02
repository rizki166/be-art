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
import { UpdateUserRequest } from '../../domain/model/request/update_user_request';
import { UserStatus } from '../../domain/model/entities/enum';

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

  async findMe(): Promise<UserResponse | null> {
    const payload = this.currentUser.user;

    if (!payload?.id) return null;

    const user = await this.repo.findOne({
      where: { id: payload.id },
    });

    if (!user) return null;

    return UserResponse.convertFromEntity(user);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await this.repo.findOne({ where: { email } });
  }
  
  async findAllUsersWithCreditsAndPayments(): Promise<UserEntity[]> {
    return this.repo.find({
      relations: ['credits', 'payments'],
      order:{
        createdAt:'DESC'
      }
    });
  }

  async findById(id: number): Promise<UserEntity | null> {
    console.log(`Finding user with ID: ${id}`);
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
    return this.repo.find({
      order: {
        createdAt : 'DESC',
      },
    });
  }

  async create(data: RegisterUserRequest): Promise<UserEntity> {
    const hashed = await bcrypt.hash(data.password, 10);
    return this.repo.save({
      ...data,
      password: hashed,
      role: data.role ?? UserRole.USER,
      isActive: data.isActive ?? UserStatus.INACTIVE,
    });
  }

  async update(
    data: UpdateUserRequest & { image?: string },
    id: number,
  ): Promise<UserEntity> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User not found');

    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    Object.assign(user, {
      ...data,
      image: data.image ?? user.image,
      date_of_birth: data.date_of_birth
        ? new Date(data.date_of_birth)
        : user.date_of_birth,
    });

    return this.repo.save(user);
  }

  async removeById(id: number): Promise<void> {
    await this.repo.softDelete(id);
  }

  async save(data: UserEntity): Promise<UserEntity> {
    return this.repo.save(data);
  }
  async findUserByIdWithSummary(userId: number) {
    return this.baseRepo
      .createQueryBuilder('user')

      .select([
        'user.id',
        'user.name',
        'user.email',
        'user.role',
        'user.image',
        'user.phone',
        'user.date_of_birth',
        'user.isActive',
        // 'created_at',
      ])

      .leftJoin('user.payments', 'payment', 'payment.status = :paymentStatus', {
        paymentStatus: 'success',
      })
      .addSelect([
        'payment.id',
        'payment.transaction_id',
        'payment.amount',
        'payment.payment_method',
        'payment.status',
        'payment.created_at',
      ])

      .leftJoin('payment.package', 'package')
      .addSelect([
        'package.id',
        'package.name',
        'package.credit',
        'package.validity',
        'package.final_price',
      ])

      .leftJoin('user.bookings', 'booking', 'booking.status = :bookingStatus', {
        bookingStatus: 'Confirmed',
      })
      .addSelect([
        'booking.id',
        'booking.status',
        'booking.credit_used',
        'booking.created_at',
      ])

      .leftJoin('booking.class', 'class', 'class.status = :classStatus', {
        classStatus: 'COMPLETED',
      })
      .addSelect([
        'class.id',
        'class.name_class',
        'class.type_class',
        'class.date',
        'class.credit_required',
      ])

      .where('user.id = :userId', { userId })
      .getOne();
  }

  async findByResetToken(token: string): Promise<UserEntity | null> {
    return this.repo.findOne({
      where: { reset_password_token: token },
    });
  }
  async deleteProfileImage(userId: number): Promise<UserEntity> {
    const user = await this.findById(userId);
    if (!user) throw new NotFoundException('User not found');

    if (user.image) {
      const fs = await import('fs');
      const path = await import('path');
      const filePath = path.join(
        process.cwd(),
        'public/uploads/users',
        user.image,
      );
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    user.image = undefined;
    return this.repo.save(user);
  }
}
