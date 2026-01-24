import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Put,
  Res,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { Response } from 'express';
import { UserService } from '../../application/user_service';
import ExcelJS from 'exceljs';
import { AuthGuard } from '../guard/auth_guard';
import { AdminGuard } from '../guard/admin_guard';
import { UpdateUserRequest } from '../../domain/model/request/update_user_request';
import { UploadImage } from 'src/shared/interceptor/upload_response_interceptor';

// @UseGuards(AuthGuard)
@Controller('api/user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('all')
  async getAll() {
    return await this.userService.findAll();
  }

  @Get('members')

  async getMemberData() {
    return await this.userService.findAllWithSummary();
  }
  @Get('export/excel')
  async exportExcel(@Res() res: Response) {
    try {
      const members = await this.userService.findAllWithSummary();

      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet('User Management');

      sheet.addRow([
        'Name',
        'Joined',
        'Credit',
        'Spent',
        'Last Activity',
        'Email',
        'Status',
      ]);

      const formatDate = (value: string) => {
        const d = new Date(value);
        return d.toLocaleDateString('id-ID');
      };

      const formatRupiah = (amount: number) =>
        new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0,
        }).format(amount);

      members.forEach((m: any) => {
        sheet.addRow([
          m.name,
          formatDate(m.createdAt),
          m.totalCredit,
          formatRupiah(m.totalSpent),
          formatDate(m.last_activity),
          m.email,
          m.isActive ? 'Active' : 'Inactive',
        ]);
      });

      sheet.columns.forEach((column) => {
        column.width = 20;
      });

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      );
      res.setHeader(
        'Content-Disposition',
        'attachment; filename=user-management.xlsx',
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to generate Excel' });
    }
  }

  @Get('members/:id')
  async getMemberProfileById(@Param('id') id: string) {
    return await this.userService.findByIdWithSummary(parseInt(id, 10));
  }

  @UseGuards(AuthGuard)
  @Get('me')
  async me() {
    const user = await this.userService.findMe();

    return {
      status: true,
      message: 'Success',
      data: user?.toMap,
    };
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.userService.findById(parseInt(id, 10));
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Get('summary/:id')
  async adminFindById(@Param('id') id: string) {
    return await this.userService.findByIdWithSummary(parseInt(id, 10));
  }
  @UseGuards(AuthGuard)
  @Put(':id')
  @UploadImage('uploads/users')
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserRequest,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const image = file ? file.filename : undefined;
    return this.userService.update(id, body, image);
  }
  @UseGuards(AuthGuard)
  @Delete(':id/image')
  async deleteImage(@Param('id') id: string) {
    return this.userService.deleteProfileImage(+id);
  }
}
