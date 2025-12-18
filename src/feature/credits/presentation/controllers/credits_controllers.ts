import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Param,
  Delete,
  Put,
  BadRequestException,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { Request } from 'express';
import { CreditService } from '../../application/credit_service';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { AdminGuard } from 'src/feature/auth/presentation/guard/admin_guard';
// import { TimetablesService } from '../../application/credit_service';
// import { CreateTimetablesRequest } from '../../domain/model/request/credits_request';
// import { ClassEntity } from '../../domain/model/entities/credits_entity';

interface AuthenticatedRequest extends Request {
  user?: any;
}

@Controller('api/credits')
export class CreditController {
  constructor(private readonly CreditsService: CreditService) {}

  @UseGuards(AuthGuard)
  // @Post()
  // // async createPayment(
  // //   @Body() dto: CreateTimetablesRequest,
  // //   @Req() req: AuthenticatedRequest,
  // // ) {
  // //   const userId = req.user?.id;
  // //   const result = await this.timetablesService.createPayment(userId, dto);

  // //   return {
  // //     status: true,
  // //     message: 'Payment created successfully',
  // //     data: result,
  // //   };
  // // }
  @UseGuards(AuthGuard, AdminGuard)
  @Get('all')
  getAllCredits() {
    return this.CreditsService.findAll();
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getMyCredits(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;
    return this.CreditsService.findAllByUser(userId);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Get('activity')
  getAllCreditActivity() {
    return this.CreditsService.getAllCreditActivity();
  }
  @UseGuards(AuthGuard)
  @Get('history')
  getMyCreditHistory(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;

    if (!userId || isNaN(Number(userId))) {
      throw new BadRequestException('Invalid user id');
    }

    return this.CreditsService.findAllByUser(Number(userId));
  }

  @UseGuards(AuthGuard)
  @Get('active/total')
  getMyTotalActiveCredits(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;
    return this.CreditsService.getActiveCredits(userId);
  }

  @UseGuards(AuthGuard)
  @Get('activity/me')
  getMyActivity(@Req() req: AuthenticatedRequest) {
    const userId = req.user?.id;
    return this.CreditsService.getAllCreditActivityByUserId(userId);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Get(':id')
  getCreditById(@Param('id') id: number) {
    return this.CreditsService.findById(id);
  }
  // @Get(':id')
  // getTimetableById(@Param('id') id: number) {
  //   return this.timetablesService.findById(id);
  // }
  // @Delete(':id')
  // deleteTimetable(@Param('id') id: number) {
  //   return this.timetablesService.removeById(id);
  // }
  // @Put(':id')
  // updateTimetable(@Param('id') id: number, @Body() data: any) {
  //   return this.timetablesService.update(data, id);
  // }

  // @Post('create')
  // async create(@Body() data: CreateTimetablesRequest) {
  //   const payload: Partial<ClassEntity> = {
  //     ...data,
  //     date: new Date(data.date),
  //   };

  //   return this.timetablesService.create(payload);
  // }
}
