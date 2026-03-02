import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UserEntity } from '../domain/model/entities/user_entity';
import {
  USER_REPOSITORY,
  UserRepository,
} from '../domain/repository/user_repository';
import { RegisterUserRequest } from '../domain/model/request/register_user_request';
import { UserResponse } from '../domain/model/response/user_response';
import {
  PAYMENT_REPOSITORY,
  PaymentRepository,
} from 'src/feature/payment/domain/repository/payment_repository';
import {
  CREDITS_REPOSITORY,
  CreditsRepository,
} from 'src/feature/credits/domain/repository/credits_repository';
import { UpdateUserRequest } from '../domain/model/request/update_user_request';
import path from 'path/win32';
// import { USER_VERIFICATION_REPOSITORY, UserVerificationRepository } from '../domain/repository/user_verif_repository';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY)
    private usersRepository: UserRepository,

    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepository: PaymentRepository,
    @Inject(CREDITS_REPOSITORY)
    private readonly creditsRepository: CreditsRepository,
  ) {}

  async findMe(): Promise<UserResponse | null> {
    return this.usersRepository.findMe();
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return await  this.usersRepository.findByEmail(email);
  }

  async findAll(): Promise<UserResponse[]> {
    const result = await this.usersRepository.findAll();
    return UserResponse.convertListFromEntities(result);
  }

  findById(id: number): Promise<UserEntity | null> {
    return this.usersRepository.findById(id);
  }
  async create(data: RegisterUserRequest): Promise<UserResponse | null> {
    const result = await this.usersRepository.create(data);
    return UserResponse.convertFromEntity(result);
  }

  async update(
    id: number,
    data: UpdateUserRequest,
    image?: string | null,
  ): Promise<UserResponse | null> {
    const user = await this.usersRepository.findById(id);
    if (!user) return null;

    if (image) {
      user.image = image;
    }

    Object.assign(user, data);

    const result = await this.usersRepository.save(user);
    return UserResponse.convertFromEntity(result);
  }

  async removeById(id: number): Promise<void> {
    return await this.usersRepository.removeById(id);
  }

  async findAllWithSummary() {
    const users =
      await this.usersRepository.findAllUsersWithCreditsAndPayments();

    return users.map((user) => {
      const response = UserResponse.convertFromEntity(user)!;

      const totalCredit =
        user.credits?.reduce((sum, c) => sum + c.total_credit, 0) ?? 0;

      const remainingCredit =
        user.credits?.reduce((sum, c) => sum + c.remaining_credit, 0) ?? 0;

      const totalSpent =
        user.payments
          ?.filter((p) => p.status === 'success')
          .reduce((sum, p) => sum + p.amount, 0) ?? 0;

      response.totalCredit = totalCredit;
      response.remainingCredit = remainingCredit;
      response.totalSpent = totalSpent;

      return response;
    });
  }

  async findByIdWithSummary(id: number) {
    const user = await this.usersRepository.findUserByIdWithSummary(id);
    if (!user) return null;
    return user;
  }

  async profile(id: number) {
    return await this.usersRepository.findById(id);
  }
  async getUserSummary(userId: number) {
    const user = await this.usersRepository.findUserByIdWithSummary(userId);
    if (!user) return null;

    const totalCredit =
      user.credits?.reduce((sum, c) => sum + c.total_credit, 0) ?? 0;
    const remainingCredit =
      user.credits?.reduce((sum, c) => sum + c.remaining_credit, 0) ?? 0;
    const totalSpent =
      user.payments?.reduce((sum, p) => sum + p.amount, 0) ?? 0;

    const classesAttended =
      user.bookings
        ?.filter((b) => b.class?.status === 'COMPLETED')
        .map((b) => ({
          className: b.class.name_class,
          type: b.class.type_class,
          instructor: b.class.instructor,
          date: b.class.date,
          status: b.class.status,
        })) ?? [];

    const totalClasses = classesAttended.length;

    const packagesPurchased =
      user.payments?.map((p) => ({
        packageName: p.package?.name,
        credit: p.package?.credit,
        validity: p.package?.validity,
        amount: p.amount,
        status: p.status,
        date: p.created_at,
      })) ?? [];

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      totalCredit,
      remainingCredit,
      totalSpent,
      totalClasses,
      classesAttended,
      packagesPurchased,
    };
  }

  async saveResetToken(
    userId: number,
    token: string,
    expiredAt: Date,
  ): Promise<UserEntity | null> {
    const user = await this.findById(userId);
    if (!user) return null;

    user.reset_password_token = token;
    user.reset_password_expired_at = expiredAt;

    return this.usersRepository.save(user);
  }

  async findByResetToken(token: string): Promise<UserEntity | null> {
    return this.usersRepository.findByResetToken(token);
  }
  async save(user: UserEntity): Promise<UserEntity> {
    return this.usersRepository.save(user);
  }

  async deleteProfileImage(userId: number) {
    const user = await this.usersRepository.deleteProfileImage(userId);
    if (!user) throw new NotFoundException('Failed to delete profile image');
    return user;
  }
}
