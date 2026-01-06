import { Inject, Injectable } from '@nestjs/common';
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

  findMe(): UserResponse | null {
    return this.usersRepository.findMe();
  }
  findByEmail(email: string): Promise<UserEntity | null> {
    return this.usersRepository.findByEmail(email);
  }

  async findAll(): Promise<UserResponse[]> {
    const result = await this.usersRepository.findAll();
    return UserResponse.convertListFromEntities(result);
  }

  async findById(id: number): Promise<UserResponse | null> {
    const result = await this.usersRepository.findById(id);
    return UserResponse.convertFromEntity(result);
  }

  async create(data: RegisterUserRequest): Promise<UserResponse | null> {
    const result = await this.usersRepository.create(data);
    return UserResponse.convertFromEntity(result);
  }

  async update(
    id: number,
    data: RegisterUserRequest,
  ): Promise<UserResponse | null> {
    const result = await this.usersRepository.update(data, id);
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
    const user =
      await this.usersRepository.findUserByIdWithCreditsAndPayments(id);
    if (!user) return null;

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
  }

  async profile(id: number) {
    return await this.usersRepository.findById(id);
  }
}
