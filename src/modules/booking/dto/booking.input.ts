import { BookingStatus } from "@faizudheen/shared";
import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsMongoId } from "class-validator";

export class BookingInput {
    @ApiProperty({
        description: 'The unique ID of the booking',
        example: '60d5ecb8637213001faf003b'
    })
    @IsMongoId()
    bookingId: string;

    @ApiProperty({
        description: 'The new status of the booking',
        enum: BookingStatus,
        example: BookingStatus.WORKER_ACCEPTED
    })
    @IsEnum(BookingStatus)
    bookingStatus: BookingStatus
}
