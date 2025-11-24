import { Controller, Param, Post, Req, UseGuards } from '@nestjs/common';
import { BookingClassService } from '../../application/booking_service';
import { AuthGuard } from 'src/feature/auth/presentation/guard/auth_guard';

@Controller('classes')
export class BookingClassController {
  constructor(private readonly bookingClassService: BookingClassService) {}

  @UseGuards(AuthGuard)
  @Post(':classId/book')
  book(@Req() req, @Param('classId') classId: number) {
    const userId = req.user.id; 
    return this.bookingClassService.bookClass(userId, classId);
  }
}
