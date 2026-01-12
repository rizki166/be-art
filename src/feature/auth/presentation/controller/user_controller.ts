import { Controller, Get, Param, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { UserService } from '../../application/user_service';
import ExcelJS from 'exceljs';
import { AuthGuard } from '../guard/auth_guard';
import { AdminGuard } from '../guard/admin_guard';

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
  async findMe() {
    return await this.userService.findMe();
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.userService.findById(parseInt(id, 10));
  }

  @UseGuards(AuthGuard,AdminGuard)
  @Get('summary/:id')
  async adminFindById(@Param('id') id: string) {
    return await this.userService.findByIdWithSummary(parseInt(id, 10));
  }
}
