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
  HttpException,
  HttpStatus,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { Request } from 'express';
// import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { TimetablesService } from '../../application/timetables_service';
import { CreateTimetablesRequest } from '../../domain/model/request/timetables_request';
import { ClassEntity } from '../../domain/model/entities/timetables_entity';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { AdminGuard } from 'src/feature/auth/presentation/guard/admin_guard';
import { RescheduleBookingDto } from '../../domain/model/request/reschedule-booking.dto';

interface AuthenticatedRequest extends Request {
  user?: any;
}

@Controller('api/timetables')
export class TimeTablesController {
  constructor(private readonly timetablesService: TimetablesService) {}

  // @UseGuards(AuthGuard)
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

  @UseGuards(AuthGuard)
  @Get('upcoming')
  getUpcomingTimetable(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.timetablesService.findUpcomingClassUser(userId);
  }
  @UseGuards(AuthGuard)
  @Get('history')
  getHistoryTimetable(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;
    return this.timetablesService.findHistoryClassUser(userId);
  }

  @Get('all')
  getTimetable() {
    return this.timetablesService.findAll();
  }
  @Get(':id')
  getTimetableById(@Param('id') id: number) {
    return this.timetablesService.findById(id);
  }
  @Delete(':id')
  async deleteTimetable(@Param('id') id: number) {
    try {
      return await this.timetablesService.removeById(id);
    } catch (error) {
      if (error.message.includes('Cannot delete or update a parent row')) {
        throw new HttpException(
          {
            status: false,
            message:
              'Cannot delete this class because it is associated with bookings.',
          },
          HttpStatus.BAD_REQUEST,
        );
      }
      throw new HttpException(
        {
          status: false,
          message: 'Internal server error',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put(':id')
  updateTimetable(@Param('id') id: number, @Body() data: any) {
    return this.timetablesService.update(data, id);
  }

  @Post('create')
  async create(
    @Body() data: CreateTimetablesRequest & { classPackageId: number },
  ) {
    if (!data.classPackageId) {
      throw new BadRequestException('classPackageId wajib dipilih');

    }

    const payload: Partial<ClassEntity> & { classPackageId: number } = {
      instructor: data.instructor,
      duration: data.duration,
      instructorLevel:data.instructorLevel,
      capacity: data.capacity,
      credit_required: data.credit_required,
      date: new Date(data.date),
      classPackageId: data.classPackageId, 
    };

    return this.timetablesService.create(payload);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Put(':id/cancel')
  async cancelClass(@Param('id') id: number) {
    return this.timetablesService.cancelClass(id);
  }

  @Post(':bookingId/reschedule')
  async rescheduleBooking(
    @Param('bookingId', ParseIntPipe) bookingId: number,
    @Body() dto: RescheduleBookingDto,
  ) {
    return this.timetablesService.rescheduleBooking(
      bookingId,
      dto.new_class_id,
      dto.reason,
    );
  }

  @Get('participants/:id')
  async getClassParticipants(@Param('id') id: number) {
    return this.timetablesService.getClassParticipants(id);
  }
}
