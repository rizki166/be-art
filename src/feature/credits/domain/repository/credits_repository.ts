import { CreditEntity } from '../model/entities/credits_entity';
import { CreditsResponse } from '../model/response/credits_response';

export const CREDITS_REPOSITORY = 'CREDITS_REPOSITORY';

export interface CreditsRepository {
  findAll(): Promise<CreditsResponse[]>;
  findById(id: number): Promise<CreditEntity | null>;
  create(data: Partial<CreditEntity>): CreditEntity;
  save(entity: CreditEntity): Promise<CreditEntity>;
  update(data: Partial<CreditEntity>, id: number): Promise<CreditEntity | null>;
  removeById(id: number): Promise<void>;
  findByUserActive(
    userId: number,
    packageId: number,
  ): Promise<CreditEntity | null>;

  findAllCreditsByUser(userId: number): Promise<CreditEntity[]>;

  findActiveCreditsByUser(userId: number): Promise<CreditEntity[]>;
  findActiveCreditsByUsers(userId: number): Promise<CreditEntity[]>;
  decreaseCredit(creditId: number, creditUsed: number): Promise<CreditEntity>;
  addCreditRefund(
    userId: number,
    creditAmount: number,
    activityType: string,
  ): Promise<CreditEntity>;

  findUnlimitedActiveCredits(): Promise<CreditEntity[]>;
  findFirstUnlimitedInactiveByUser(
    userId: number,
  ): Promise<CreditEntity | null>;
  findFirstInactiveByUser(userId: number): Promise<CreditEntity | null>;
}
