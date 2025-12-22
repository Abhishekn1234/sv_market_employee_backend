import { WorkerDocument, WorkerStatus } from "@faizudheen/shared";
import { ApiProperty } from "@nestjs/swagger";
import { Types } from "mongoose";

export class WorkerDTO {
    @ApiProperty({
        description: 'Array of category IDs assigned to the worker',
        type: [String],
        example: ['507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012'],
    })
    categoryIds: Types.ObjectId[];

    @ApiProperty({
        description: 'Array of service tier IDs assigned to the worker',
        type: [String],
        example: ['507f1f77bcf86cd799439013', '507f1f77bcf86cd799439014'],
    })
    serviceTierIds: Types.ObjectId[];

    @ApiProperty({
        description: 'Current status of the worker',
        enum: WorkerStatus,
        example: 'active',
    })
    status: WorkerStatus;

    constructor(worker: WorkerDocument) {
        this.categoryIds = worker.categoryIds;
        this.serviceTierIds = worker.serviceTierIds;
        this.status = worker.status;
    }
}