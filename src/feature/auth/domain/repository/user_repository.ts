import { UserEntity } from '../model/entities/user_entity';
import { RegisterUserRequest } from '../model/request/register_user_request';
import { UpdateUserRequest } from '../model/request/update_user_request';
import { UserResponse } from '../model/response/user_response';

export const USER_REPOSITORY = 'USER_REPOSITORY';
export interface UserRepository {
  findMe(): Promise<UserResponse | null>;
  findAll(): Promise<UserEntity[]>;
  findById(id: number): Promise<UserEntity | null>;
  create(data: RegisterUserRequest): Promise<UserEntity | null>;
  update(data: UpdateUserRequest, id: number): Promise<UserEntity | null>;
  removeById(id: number): Promise<void>;
  save(data: UserEntity): Promise<UserEntity>;
  findAllUsersWithCreditsAndPayments(): Promise<UserEntity[]>;
  findUserByIdWithCreditsAndPayments(id: number): Promise<UserEntity | null>;
  findUserByIdWithSummary(userId: number): Promise<UserEntity | null>;
  findByResetToken(token: string): Promise<UserEntity | null>;
  deleteProfileImage(userId: number): Promise<UserEntity>;
  findByEmail(email: string): Promise<UserEntity | null>;
}
