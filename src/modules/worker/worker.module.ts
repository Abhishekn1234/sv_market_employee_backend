import { Module } from '@nestjs/common';
import { WorkerService } from './worker.service';
import { MongooseModule } from '@nestjs/mongoose';
import { WorkerEntity, WorkerSchema } from '@faizudheen/shared';
import { WorkerController } from './worker.controller';

@Module({
  imports:[
    MongooseModule.forFeature([
      {name: WorkerEntity.name, schema: WorkerSchema}
    ])
  ],
  providers: [WorkerService],
  exports:[WorkerService],
  controllers: [WorkerController]
})
export class WorkerModule {}
