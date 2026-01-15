import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { AssignWorkerEntity, AssignWorkerSchema, BookingEntity, BookingSchema, BookingModule as CommonBookingModule, WorkerEntity, WorkerSchema } from '@faizudheen/shared';
import { MongooseModule } from '@nestjs/mongoose';
import { WorkerModule } from '../worker/worker.module';
import { BookingController } from './booking.controller';

@Module({
  imports:[
    CommonBookingModule,
    WorkerModule,
    MongooseModule.forFeature([
      {name: BookingEntity.name, schema: BookingSchema},
      {name: AssignWorkerEntity.name, schema: AssignWorkerSchema},
      {name: WorkerEntity.name, schema: WorkerSchema}
    ])
  ],
  providers: [BookingService],
  controllers: [BookingController]
})
export class BookingModule {}
