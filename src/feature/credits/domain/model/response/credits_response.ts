// import { CreditsEntity } from '';

import { CreditEntity } from '../entities/credits_entity';

export class CreditsResponse {
  id: number;
  total_credit: number;
  remaining_credit: number;
  expired_at: Date;
  created_at: Date;
  updated_at: Date;

  user?: {
    id: number;
    name?: string;
    username?: string;
  };

  package?: {
    id: number;
    name: string;
    credit: number;
    price: number;
  };

  constructor(entity: CreditEntity) {
    this.id = entity.id;
    this.total_credit = entity.total_credit;
    this.remaining_credit = entity.remaining_credit;
    this.expired_at = entity.expired_at;
    this.created_at = entity.created_at;
    this.updated_at = entity.updated_at;

    if (entity.user) {
      this.user = {
        id: entity.user.id,
        name: entity.user.name,
        username: entity.user.username,
      };
    }

    // Relasi Package
    if (entity.package) {
      this.package = {
        id: entity.package.id,
        name: entity.package.name,
        credit: entity.package.credit,
        price: entity.package.price,
      };
    }
  }
}
