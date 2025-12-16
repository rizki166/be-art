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
import { InstructureService } from '../../application/instructure_service';
import { UploadImage } from 'src/shared/interceptor/upload_response_interceptor';

@Controller('api/instructure')
export class InstructureController {
  constructor(private readonly service: InstructureService) {}

  @Get()
  async getAll() {
    return this.service.getAll();
  }

  @Post()
  @UploadImage('uploads/instructure')
  async create(
    @Body() body: { name: string },
    @UploadedFile() file?: Express.Multer.File,
  ) {
    console.log('Body:', body);
    console.log('File:', file);

    const image = file ? file.filename : null;
    return this.service.create({
      name: body?.name,
      image: file ? file.filename : undefined,
    });
  }
  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.service.delete(Number(id));
  }
  @Put(':id')
  async update(@Param('id') id: number, @Body() body: { name: string }) {
    return this.service.update(Number(id), body);
  }
}
