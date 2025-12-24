import { WorkerDocument, WorkerEntity, WorkerStatus } from '@faizudheen/shared';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { WorkerInput } from './dto/worker.input';
import { WorkerDTO } from './dto/worker.dto';

@Injectable()
export class WorkerService {
    constructor(
        @InjectModel(WorkerEntity.name)
        private workerModel: Model<WorkerDocument>,
    ) { }


    async createOrUpdateWorker(userId: Types.ObjectId, input: WorkerInput): Promise<WorkerDTO> {
        let worker: WorkerDocument | null;
        worker = await this.workerModel.findOne({ userId });
        const categoryIds = input.categoryIds?.map(id => new Types.ObjectId(id)) ?? [];
        const serviceTierIds = input.serviceTierIds?.map(id => new Types.ObjectId(id)) ?? [];
        if (!worker) {
            worker = await this.workerModel.create({
                userId,
                categoryIds,
                serviceTierIds,
                status: WorkerStatus.PENDING_APPROVAL,
                location: input.location,
                serviceRadius: 1,
            })

            return worker;
        }
        if(!worker.location){
            worker.location = {
                type:'Point',
                coordinates:[39.1611, 21.5292]
            }
        }

        worker!.categoryIds = categoryIds.length > 0 ? categoryIds : worker!.categoryIds;
        worker!.serviceTierIds = serviceTierIds.length > 0 ? serviceTierIds : worker!.serviceTierIds;
        worker!.status =input.status ?? worker.status;
        worker!.location = input.location ?? worker!.location;
        worker!.serviceRadius = input.serviceRadius ?? worker!.serviceRadius;
        await worker!.save();

        return worker!;
    }

    async getWorker(userId: Types.ObjectId) {
        const worker = await this.workerModel.findOne({ userId });
        return worker;
    }
}
