import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BookingClassService } from '../../application/booking_service';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';
import { AdminGuard } from 'src/feature/auth/presentation/guard/admin_guard';
import { RescheduleBookingDto } from 'src/feature/timetables/domain/model/request/reschedule-booking.dto';

@Controller('api/bookings')
export class BookingClassController {
  constructor(private readonly bookingClassService: BookingClassService) {}

  @UseGuards(AuthGuard)
  @Post(':classId/book')
  book(@Req() req, @Param('classId') classId: number) {
    const userId = req.user.id;
    return this.bookingClassService.bookClass(userId, classId);
  }

  @UseGuards(AuthGuard)
  @Get('class/upcoming')
  getUserUpcomingClasses(@Req() req) {
    const userId = req.user.id;
    return this.bookingClassService.getUserUpcomingClasses(userId);
  }

  @UseGuards(AuthGuard)
  @Get('class/history')
  getUserHistoryClasses(@Req() req) {
    const userId = req.user.id;
    return this.bookingClassService.getUserHistoryClasses(userId);
  }

  @UseGuards(AuthGuard, AdminGuard)
  @Post(':userId/:classId/book')
  bookViaAdmin(
    @Req() req,
    @Param('userId') userId: number,
    @Param('classId') classId: number,
  ) {
    const adminUserId = req.user.id;
    return this.bookingClassService.bookViaAdmin(adminUserId, userId, classId);
  }
  @UseGuards(AuthGuard)
  @Get('class')
  findAllClassUser(@Req() req) {
    const userId = req.user.id;
    return this.bookingClassService.findAllClassUser(userId);
  }
  @UseGuards(AuthGuard, AdminGuard)
  @Get('')
  getBookings(@Req() req) {
    return this.bookingClassService.getBookings();
  }

  @UseGuards(AuthGuard)
  @Patch('class/:classId/cancel')
  cancelClass(@Req() req, @Param('classId') classId: number) {
    return this.bookingClassService.cancelClassFromUser(
      req.user.id,
      Number(classId),
    );
  }
  @UseGuards(AuthGuard)
  @Get('class/:userId/users')
  @UseGuards(AuthGuard, AdminGuard)
  @Get(':id')
  getBookingId(@Req() req, @Param('id') id: number) {
    return this.bookingClassService.getBookingId(id);
  }

  @Post(':bookingId/reschedule')
  async rescheduleBooking(
    @Param('bookingId', ParseIntPipe) bookingId: number,
    @Body() dto: RescheduleBookingDto,
  ) {
    return this.bookingClassService.rescheduleBooking(
      bookingId,
      dto.new_class_id,
      dto.reason,
    );
  }

  @Get(':id')
  getBookingIds(@Req() req, @Param('id') id: number) {
    return this.bookingClassService.getBookingId(id);
  }
}
