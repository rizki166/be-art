import { PackageEntity } from '../../../../feature/package/domain/model/entities/package_entity';
import { ClassEntity } from '../../../../feature/timetables/domain/model/entities/timetables_entity';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
// import { PackageEntity } from './package_entity';

@Entity('class')
export class ClassEntityPackage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: true })
  nameClass: string;

  @Column({ nullable: true })
  typeClass: string;

  @Column({ nullable: true })
  instructorLevel: string;

  @ManyToMany(() => PackageEntity, (pkg) => pkg.allowedClasses)
  packages: PackageEntity[];

  @ManyToOne(() => ClassEntity, (cls) => cls.packageVariants)
  @JoinColumn({ name: 'class_id' })
  class: ClassEntity;
}
