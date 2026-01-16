import { ApiProperty } from "@nestjs/swagger";
import { IsMongoId } from "class-validator";

export class CancelBookingInput {
    @ApiProperty({
        description: 'The unique ID of the booking to cancel',
        example: '60d5ecb8637213001faf003b'
    })
    @IsMongoId()
    bookingId: string;
}
