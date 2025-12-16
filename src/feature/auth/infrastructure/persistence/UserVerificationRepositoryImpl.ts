import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan } from 'typeorm';
import { UserVerificationEntity } from '../../domain/model/entities/user_verification_entity';
import { UserVerificationRepository } from '../../domain/repository/user_verif_repository';

@Injectable()
export class UserVerificationRepositoryImpl
  implements UserVerificationRepository
{
  constructor(
    @InjectRepository(UserVerificationEntity)
    private readonly repo: Repository<UserVerificationEntity>,
  ) {}

  save(entity: UserVerificationEntity): Promise<UserVerificationEntity> {
    return this.repo.save(entity);
  }

  async findActiveByUser(
    userId: number,
  ): Promise<UserVerificationEntity | null> {
    return this.repo.findOne({
      where: {
        user: { id: userId },
        isUsed: false,
      },
      order: { createdAt: 'DESC' },
    });
  }

  async markAsUsed(id: number): Promise<void> {
    await this.repo.update(id, { isUsed: true });
  }

  async countRequestsInLastHour(userId: number): Promise<number> {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    return this.repo.count({
      where: {
        user: { id: userId },
        createdAt: MoreThan(oneHourAgo),
      },
    });
  }

  async invalidatePreviousCodes(userId: number): Promise<void> {
    await this.repo.update(
      { user: { id: userId }, isUsed: false },
      { isUsed: true },
    );
  }
  async findValidCode(
    userId: number,
    code: string,
  ): Promise<UserVerificationEntity | null> {
    return this.repo.findOne({
      where: {
        user: { id: userId },
        code: code,
        isUsed: false,
      },
    });
  }
}
