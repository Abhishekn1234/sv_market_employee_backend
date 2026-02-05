import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingInput } from './dto/booking.input';
import { Types } from 'mongoose';
import { CurrentUser, JwtAuthGuard, StartWorkInput, CompleteWorkInput, VerifyOTPInput } from '@faizudheen/shared';
import type { JwtUser, PaginationInput } from '@faizudheen/shared';
import { CancelBookingInput } from './dto/cancel-booking.input';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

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

    @Post('start-work')
    @ApiOperation({ summary: 'Start work by entering OTP provided by customer' })
    @ApiBody({ type: StartWorkInput })
    @ApiResponse({ status: 200, description: 'Work started successfully' })
    @ApiResponse({ status: 400, description: 'Invalid OTP or booking status' })
    @ApiResponse({ status: 404, description: 'Booking not found' })
    async startWork(
        @CurrentUser() user: JwtUser,
        @Body() input: StartWorkInput
    ) {
        return await this.bookingService.startWork(new Types.ObjectId(user.id), input);
    }

    @Post('complete-work')
    @ApiOperation({ summary: 'Mark work as completed and provide actual work duration' })
    @ApiBody({ type: CompleteWorkInput })
    @ApiResponse({ status: 200, description: 'Work marked as completed' })
    @ApiResponse({ status: 400, description: 'Invalid booking status or missing work duration' })
    @ApiResponse({ status: 404, description: 'Booking not found' })
    async completeWork(
        @CurrentUser() user: JwtUser,
        @Body() input: CompleteWorkInput
    ) {
        return await this.bookingService.completeWork(new Types.ObjectId(user.id), input);
    }

    @Post('verify-completion-otp')
    @ApiOperation({ summary: 'Verify completion OTP and finalize work completion' })
    @ApiBody({ type: VerifyOTPInput })
    @ApiResponse({ status: 200, description: 'Work completion confirmed' })
    @ApiResponse({ status: 400, description: 'Invalid OTP' })
    @ApiResponse({ status: 404, description: 'Booking not found' })
    async verifyCompletionOTP(
        @CurrentUser() user: JwtUser,
        @Body() input: VerifyOTPInput
    ) {
        return await this.bookingService.verifyCompletionOTP(new Types.ObjectId(user.id), input);
    }
}

