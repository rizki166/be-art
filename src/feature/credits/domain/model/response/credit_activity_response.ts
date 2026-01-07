import { CreditActivityEntity } from '../entities/credits_activity';

export class CreditActivityResponse {
  id: number;
  activity_type: string;
  credit_change: number;
  created_at: Date;
  credit?: {
    id: number;
    expired_at: Date;
  };
  user_id?: {
    id: number;
    name?: string;
  };
  package_id?: {
    id: number;
    name: string;
    credit: number;
    price: number;
    expired_package_member: number;
  };
  payment_id?: {
    id: number;
    transaction_id: string;
    amount: number;
    payment_method: string;
    status: string;
    created_at: Date;
    updated_at: Date;
  };
  booking_class_id?: {
    id: number;
    name?: string;
    credit?: number;
    date?: Date;
  };

  constructor(entity: CreditActivityEntity) {
    this.id = entity.id;
    this.activity_type = entity.activity_type;
    this.credit_change = entity.credit_change;
    this.created_at = entity.created_at;
    if (entity.user) {
      this.user_id = {
        id: entity.user.id,
        name: entity.user.name,
      };
    }

    if (entity.credit) {
      this.credit = {
        id: entity.credit.id,
        expired_at: entity.credit.expired_at,
      };
    }
    if (entity.package) {
      this.package_id = {
        id: entity.package.id,
        name: entity.package.name,
        credit: entity.package.credit,
        price: entity.package.price,
        expired_package_member: entity.package.expired_package_member,
      };
    }

    if (entity.payment) {
      this.payment_id = {
        id: entity.payment.id,
        transaction_id: entity.payment.transaction_id!,
        // transaction_id: entity.payment?.transaction_id,
        amount: entity.payment.amount,
        payment_method: entity.payment.payment_method,
        status: entity.payment.status,
        created_at: entity.payment.created_at,
        updated_at: entity.payment.updated_at,
      };
    }

    if (entity.booking?.class) {
      this.booking_class_id = {
        id: entity.booking.id,
        name: entity.booking.class.name_class,
        // credit: entity.booking.class.credit_required,
        date: entity.booking.class.date,
      };
    }
  }
}
