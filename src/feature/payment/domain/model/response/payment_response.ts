import { PackageEntity } from '../../../../package/domain/model/entities/package_entity';
import { UserEntity } from '../../../../auth/domain/model/entities/user_entity';

export class PaymentResponse {
  id: number;
  transaction_id: string;
  amount: number;
  payment_method: string;
  status: string;
  created_at: Date;
  updated_at: Date;

  user?: {
    id: number;
    name: string;
    username: string;
  };

  package?: {
    id: number;
    name: string;
    price: number;
  };

  constructor(entity: any) {
    this.id = entity.id;
    this.transaction_id = entity.transaction_id;
    this.amount = entity.amount;
    this.payment_method = entity.payment_method;
    this.status = entity.status;
    this.created_at = entity.created_at;
    this.updated_at = entity.updated_at;

    if (entity.user) {
      this.user = {
        id: entity.user.id,
        name: entity.user.name,
        username: entity.user.username,
      };
    }

    if (entity.package) {
      this.package = {
        id: entity.package.id,
        name: entity.package.name,
        price: entity.package.price,
      };
    }
  }
}
