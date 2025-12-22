import { ServiceTierDocument } from "@faizudheen/shared";
import { ApiProperty } from "@nestjs/swagger";

export class ServiceTierDTO {
    @ApiProperty({
        description: 'Unique identifier of the service tier',
        example: '507f1f77bcf86cd799439011',
    })
    _id: string;

    @ApiProperty({
        description: 'Code of the service tier',
        example: 'BASIC',
    })
    code: string;

    @ApiProperty({
        description: 'Display name of the service tier',
        example: 'Basic Tier',
    })
    displayName: string;

    @ApiProperty({
        description: 'Whether the service tier is active',
        example: true,
    })
    isActive: boolean;

    constructor(serviceTier: ServiceTierDocument) {
        this._id = serviceTier._id.toString();
        this.code = serviceTier.code;
        this.displayName = serviceTier.displayName;
        this.isActive = serviceTier.isActive;
    }
}