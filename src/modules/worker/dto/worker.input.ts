import { WorkerStatus } from "@faizudheen/shared";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsEnum, IsMongoId, IsNumber, IsOptional } from "class-validator";


export class WorkerInput {
    @ApiPropertyOptional({
        description: 'Array of category IDs to assign to the worker',
        type: [String],
        example: ['507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012'],
    })
    @IsOptional()
    @IsArray()
    @IsMongoId({ each: true })
    categoryIds?: string[];

    @ApiPropertyOptional({
        description: 'Array of service tier IDs to assign to the worker',
        type: [String],
        example: ['507f1f77bcf86cd799439013', '507f1f77bcf86cd799439014'],
    })
    @IsOptional()
    @IsArray()
    @IsMongoId({ each: true })
    serviceTierIds?: string[];

    @ApiProperty({
        description: "Current status of the worker",
        enum: WorkerStatus,
        example: 'ONLINE',
    })
    @IsOptional()
    @IsEnum(WorkerStatus)
    status?: WorkerStatus;


    @ApiProperty({
        description: "Current location of the worker :-> coordinates: [lng, lat]",
        type: Object,
        example: {
            type: 'Point',
            coordinates: [12.9716, 77.5946]
        }
    })
    @Type(() => Object)
    location: {
        type: 'Point';
        coordinates: [number, number];
    }

    @ApiPropertyOptional({
        description: "Current service radius of the worker. This is in KM",
        example: 1,
    })
    @IsOptional()
    @IsNumber()
    serviceRadius?: number;

}