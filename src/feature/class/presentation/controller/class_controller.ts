import {
  Controller,
  Get,
  Post,
  Body,
  UploadedFile,
  Delete,
  Param,
  Put,
} from '@nestjs/common';
import { ClassService } from '../../application/class_service';
import { UploadImage } from 'src/shared/interceptor/upload_response_interceptor';

@Controller('api/class')
export class ClassController {
  constructor(private readonly service: ClassService) {}

  @Get()
  async getAll() {
    return this.service.getAll();
  }

  @Post()
  async create(
    @Body()
    data: {
      nameClass: string;
      typeClass: string;
      instructorLevel: string;
    },
  ) {
    return this.service.create(data);
  }

  @Get(':id')
  async getId(@Param('id') id: number) {
    return this.service.getId(Number(id));
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() data: any) {
    return this.service.update(Number(id), data);
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.service.delete(Number(id));
  }
}
