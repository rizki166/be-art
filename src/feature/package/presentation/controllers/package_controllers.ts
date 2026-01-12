import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PackageService } from '../../application/package_service';
import { PackageRequest } from '../../domain/model/request/package_request';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { Auth } from 'typeorm';
import { AdminGuard } from 'src/feature/auth/presentation/guard/admin_guard';

interface AuthenticatedRequest extends Request {
  user?: any;
}

@Controller('api/package')
export class PackageController {
  constructor(private readonly packageService: PackageService) {}

  @Get('all')
  getPackages() {
    return this.packageService.getPackages();
  }
  @Post('create')
  createPackage(@Body() data: PackageRequest) {
    return this.packageService.createPackage(data);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Get('active')
  getPackagesActive() {
    return this.packageService.getPackagesActive();
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Get('inactive')
  getPackageInactive() {
    return this.packageService.getPackageInactive();
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getMemberPackages(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;
    return this.packageService.getMemberPackages(userId);
  }

  @Get(':id')
  getPackageById(@Param('id') id: number) {
    return this.packageService.getPackageById(id);
  }

  @Post('update/:id')
  updatePackage(@Body() data: PackageRequest, @Param('id') id: number) {
    return this.packageService.updatePackage(data, id);
  }
  @Delete('delete/:id')
  deletePackage(@Param('id') id: number) {
    return this.packageService.deletePackage(id);
  }
}
