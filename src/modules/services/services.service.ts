import { ServiceTier, ServiceTierDocument } from '@faizudheen/shared';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ServiceTierDTO } from './dto/service-tier.dto';

@Injectable()
export class ServicesService {
    constructor(
        @InjectModel(ServiceTier.name)
        private readonly serviceTierModel: Model<ServiceTierDocument>
    ){}


    async getServiceTier(): Promise<ServiceTierDTO[]>{
        const serviceTier = await this.serviceTierModel.find();
        return serviceTier.map(serviceTier => new ServiceTierDTO(serviceTier));
    }
}
