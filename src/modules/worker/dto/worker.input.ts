import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsMongoId, IsOptional } from "class-validator";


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

}