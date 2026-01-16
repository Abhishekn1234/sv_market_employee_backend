import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingInput } from './dto/booking.input';
import { Types } from 'mongoose';
import { CurrentUser, JwtAuthGuard } from '@faizudheen/shared';
import type { JwtUser, PaginationInput } from '@faizudheen/shared';
import { CancelBookingInput } from './dto/cancel-booking.input';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Booking')
@ApiBearerAuth()
@Controller('booking')
@UseGuards(JwtAuthGuard)
export class BookingController {
    constructor(
        private readonly bookingService: BookingService
    ) { }

    @ApiOperation({ summary: 'Get current available bookings for the worker' })
    @ApiResponse({ status: 200, description: 'Returns a paginated list of bookings' })
    @Get('available')
    async getCurrentBookings(
        @CurrentUser() user: JwtUser,
        @Body() paginationInput: PaginationInput
    ) {
        return this.bookingService.getCurrentBookings(new Types.ObjectId(user.id), paginationInput);
    }

    @ApiOperation({ summary: 'Update a booking status (Accept/Cancel)' })
    @ApiResponse({ status: 200, description: 'Booking updated successfully' })
    @Post('update')
    async updateBooking(
        @Body() input: BookingInput,
        @CurrentUser() user: JwtUser
    ) {
        return this.bookingService.updateBooking(new Types.ObjectId(input.bookingId), new Types.ObjectId(user.id), input.bookingStatus);
    }


    @ApiOperation({ summary: 'Get the currently assigned or started booking for the worker' })
    @ApiResponse({ status: 200, description: 'Returns the active booking details if any' })
    @Get('get-assigned-booking')
    async getAssignedBooking(
        @CurrentUser() user: JwtUser
    ) {
        return await this.bookingService.getActiveBookingForWorker(new Types.ObjectId(user.id));
    }


    @ApiOperation({ summary: 'Cancel a booking' })
    @ApiResponse({ status: 200, description: 'Booking cancelled successfully' })
    @Post('cancel')
    async cancelBooking(
        @Body() input: CancelBookingInput,
        @CurrentUser() user: JwtUser
    ) {
        return this.bookingService.cancelBooking(new Types.ObjectId(input.bookingId), new Types.ObjectId(user.id));
    }
}
