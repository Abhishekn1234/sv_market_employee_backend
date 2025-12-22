import { Module } from '@nestjs/common';
import { WorkerService } from './worker.service';
import { MongooseModule } from '@nestjs/mongoose';
import { WorkerEntity, WorkerSchema } from '@faizudheen/shared';

@Module({
  imports:[
    MongooseModule.forFeature([
      {name: WorkerEntity.name, schema: WorkerSchema}
    ])
  ],
  providers: [WorkerService],
  exports:[WorkerService]
})
export class WorkerModule {}
