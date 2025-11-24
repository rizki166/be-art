import { ClassEntity } from '../entities/timetables_entity';
export class TimetablesResponse {
  id: number;
  name_class: string;
  type_class: string;
  instructor: string;
  duration: string;
  capacity: string;
  credit_required: string;
  status: string;
  date: Date;
  created_at: Date;
  updated_at: Date;

  // user?: {
  //   id: number;
  //   name: string;
  //   username: string;
  // };

  // package?: {
  //   id: number;
  //   name: string;
  //   price: number;
  // };

  constructor(entity: ClassEntity) {
    this.id = entity.id;
    this.name_class = entity.name_class;
    this.type_class = entity.type_class;
    this.instructor = entity.instructor;
    this.capacity = entity.capacity;
    this.credit_required = entity.credit_required;
    this.duration = entity.duration;
    this.status = entity.status;
    this.date = entity.date;
    this.created_at = entity.created_at;
    this.updated_at = entity.updated_at;

    // if (entity.user) {
    //   this.user = {
    //     id: entity.user.id,
    //     name: entity.user.name,
    //     username: entity.user.username,
    //   };
    // }

    // if (entity.package) {
    //   this.package = {
    //     id: entity.package.id,
    //     name: entity.package.name,
    //     price: entity.package.price,
    //   };
    // }
  }
}
