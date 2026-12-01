import { Injectable } from "@nestjs/common";
import { NewsRepository } from "../domain/repository/instructure_repository";
import { CreateNewsDto } from "../presentation/dto/create";
import { UpdateNewsDto } from "../presentation/dto/update";

@Injectable()
export class NewsService {
  constructor(private readonly repo: NewsRepository) {}

  getAll() {
    return this.repo.findAll();
  }

  getById(id: string) {
    return this.repo.findById(id);
  }


  create(data: CreateNewsDto & { image?: string }) {
    return this.repo.create(data);
  }

  update(id: string, data: UpdateNewsDto & { image?: string }) {
    return this.repo.update(id as unknown as number, data);
  }

  delete(id: string) {
    return this.repo.delete(id as unknown as number);
  }
}