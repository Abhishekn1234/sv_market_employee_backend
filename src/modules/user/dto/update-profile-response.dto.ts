import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserDTO } from '@faizudheen/shared';
import { WorkerDTO } from '../../worker/dto/worker.dto';

export class UpdateProfileResponseDTO {
    @ApiProperty({
        description: 'Updated user details',
        type: () => UserDTO,
    })
    user: UserDTO;

    @ApiPropertyOptional({
        description: 'Worker details if the user is a worker',
        type: () => WorkerDTO,
        nullable: true,
    })
    worker: WorkerDTO | null;
}
