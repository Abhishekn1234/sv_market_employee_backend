import { VerificationDTO } from "@faizudheen/shared";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { WorkerDTO } from "src/modules/worker/dto/worker.dto";

export class WorkerVerificationDTO extends VerificationDTO {
    @ApiPropertyOptional({
        description: 'Worker details if the user is a worker',
        type: WorkerDTO,
        nullable: true,
    })
    worker?: WorkerDTO | null;
}