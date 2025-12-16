import { UserVerificationEntity } from '../model/entities/user_verification_entity';

export const USER_VERIFICATION_REPOSITORY = 'USER_VERIFICATION_REPOSITORY';

export interface UserVerificationRepository {
  save(entity: UserVerificationEntity): Promise<UserVerificationEntity>;
  findActiveByUser(userId: number): Promise<UserVerificationEntity | null>;
  markAsUsed(id: number): Promise<void>;
  countRequestsInLastHour(userId: number): Promise<number>;
  invalidatePreviousCodes(userId: number): Promise<void>;
  findValidCode(
    userId: number,
    code: string,
  ): Promise<UserVerificationEntity | null>;
}
