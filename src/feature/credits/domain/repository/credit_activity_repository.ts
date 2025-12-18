import { CreditActivityEntity } from '../model/entities/credits_activity';
import { CreditActivityResponse } from '../model/response/credit_activity_response';

export const CREDIT_ACTIVITY_REPOSITORY = 'CREDIT_ACTIVITY_REPOSITORY';

export interface CreditActivityRepository {
  create(data: Partial<CreditActivityEntity>): CreditActivityEntity;
  save(entity: CreditActivityEntity): Promise<CreditActivityEntity>;
  // findByCreditId(creditId: number): Promise<CreditActivityEntity[]>;
  getall(): Promise<CreditActivityResponse[]>;
  getallByUserId(userId: number): Promise<CreditActivityResponse[]>
  
}
