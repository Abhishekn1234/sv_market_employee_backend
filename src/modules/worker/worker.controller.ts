import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { WorkerService } from './worker.service';
import { WorkerInput } from './dto/worker.input';
import { WorkerDTO } from './dto/worker.dto';
import { CurrentUser, JwtAuthGuard, WorkerStatus } from '@faizudheen/shared';
import type { JwtUser } from '@faizudheen/shared';
import { Types } from 'mongoose';

@ApiTags('Worker')
@ApiBearerAuth()
@Controller('worker')
@UseGuards(JwtAuthGuard)
export class WorkerController {
    constructor(
        private workerService: WorkerService
    ) { }

    @Post('update')
    @ApiOperation({
        summary: 'Create or update worker profile',
        description: 'Creates a new worker profile or updates an existing one with the provided details including categories, service tiers, status, and location.'
    })
    @ApiBody({ type: WorkerInput })
    @ApiResponse({
        status: 201,
        description: 'Worker profile created or updated successfully',
        type: WorkerDTO
    })
    @ApiResponse({
        status: 400,
        description: 'Invalid worker status provided'
    }) 
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing JWT token'
    })
    async createOrUpdateWorker(
        @CurrentUser() user: JwtUser,
        @Body() input: WorkerInput
    ) {
        if (input.status && ![WorkerStatus.ONLINE, WorkerStatus.OFFLINE].includes(input.status)) {
            throw new Error('Invalid worker status');
        }
        return this.workerService.createOrUpdateWorker(new Types.ObjectId(user.id), input);
    }
}
