  import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
    ManyToMany,
    JoinTable,
  } from 'typeorm';
  import { PaymentEntity } from '../../../../payment/domain/model/entities/payment_entity';
  import { CreditEntity } from '../../../../credits/domain/model/entities/credits_entity';
  import { ClassEntityPackage } from '../../../../class/domain/entities/class.entity';
  // import { classEntity } from './class_entity';

  export enum PackageStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
  }
  export enum CreditScheme {
    FIXED = 'FIXED',
    UNLIMITED = 'UNLIMITED',
  }

  export enum DiscountType {
    PERCENT = 'PERCENT',
    NOMINAL = 'NOMINAL',
  }
  export enum InstructorLevel {
    JUNIOR = 'JUNIOR',
    SENIOR = 'SENIOR',
  }

  @Entity({ name: 'packages' })
  export class PackageEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Column({ type: 'int' })
    validity: number;

    @Column({ name: 'total_sold', type: 'int', default: 0 })
    totalSold: number;

    @Column({ type: 'int', default: 0 })
    revenue: number;

    @Column({ type: 'int', default: 0 })
    credit: number;

    @Column({ type: 'int', default: 0 })
    price: number;

    @Column({ type: 'int', default: 0 })
    discount: number;

    @Column({
      type: 'enum',
      enum: DiscountType,
      nullable: true,
    })
    discount_type: DiscountType;

    @Column({ type: 'int', default: 0 })
    final_price: number;

    @Column({
      type: 'enum',
      enum: PackageStatus,
      default: PackageStatus.ACTIVE,
    })
    status: PackageStatus;

    @Column({ type: 'int', default: 0 })
    active_package_member: number;

    @Column({ type: 'int', default: 0 })
    expired_package_member: number;

    @Column({ type: 'varchar', length: 100 })
    description: string | null;

    @Column({ nullable: true })
    typePackage: string;

    @OneToMany(() => PaymentEntity, (payment) => payment.package)
    payments: PaymentEntity[];

    @Column({ nullable: true })
    instructorLevel: string;

    @OneToMany(() => CreditEntity, (credit) => credit.package)
    credits: CreditEntity[];

    @Column({ type: 'boolean', default: false })
    is_trial: boolean;

    @Column({
      type: 'enum',
      enum: CreditScheme,
      default: CreditScheme.FIXED,
    })
    creditScheme: CreditScheme;
    @ManyToMany(() => ClassEntityPackage, (cls) => cls.packages)
    @JoinTable({ name: 'package_class' })
    allowedClasses: ClassEntityPackage[];

    @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
    created_at: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
    updated_at: Date;
  }
