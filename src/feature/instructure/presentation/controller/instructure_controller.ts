import { Body, Controller, Delete, Get, Param, Post, Put, UploadedFile } from "@nestjs/common";
import { NewsService } from "../../application/instructure_service";
import { UploadImage } from "../../../../shared/interceptor/upload_response_interceptor";
import { News } from "../../domain/entities/instructure.entity";

@Controller("api/news")
export class NewsController {
  constructor(private readonly service: NewsService) {}

  @Get()
  async getAll() {
    return this.service.getAll();
  }

  @Post()
  @UploadImage("uploads/news")
  async create(
    @Body()
    body: {
      slug: string;
      title: string;
      category: string;
      description: string;
      content: string;
      author: string;
      seoTitle: string;
      seoDescription: string;
      keywords: string[];
      readTime: string;
      isPublished: boolean;
      publishedAt?: Date;
    },
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.service.create({
      ...body,
      image: file?.filename,
    });
  }

  @Delete(":id")
  async delete(@Param("id") id: string) {
    return this.service.delete(id);
  }

 
}