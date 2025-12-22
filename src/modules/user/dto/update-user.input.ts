import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { WorkerInput } from 'src/modules/worker/dto/worker.input';

export class UpdateUserInput {
    @ApiPropertyOptional({
        description: 'Full name of the user',
        example: 'John Doe',
    })
    @IsString()
    @IsOptional()
    fullName?: string;

    @ApiPropertyOptional({
        description: 'Address of the user',
        example: '123 Main Street, City',
    })
    @IsString()
    @IsOptional()
    address?: string;


    
    @ApiPropertyOptional({
        description: 'Worker input',
        type: WorkerInput,
    })
    @IsOptional()
    @Transform(({ value }) => {
        if (typeof value === 'string') {
            const parsed = JSON.parse(value);
            const workerInput = new WorkerInput();
            Object.assign(workerInput, parsed);
            return workerInput;
        }
        return value;
    })
    @IsObject()
    @ValidateNested()
    @Type(() => WorkerInput)
    worker?: WorkerInput;
}