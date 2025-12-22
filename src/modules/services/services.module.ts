import { Module } from '@nestjs/common';
import { ServicesService } from './services.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ServiceTier, ServiceTierSchema } from '@faizudheen/shared';
import { ServicesController } from './services.controller';

@Module({
  imports:[
    MongooseModule.forFeature([
      { name: ServiceTier.name, schema: ServiceTierSchema }
    ])
  ],
  providers: [ServicesService],
  controllers: [ServicesController]
})
export class ServicesModule {}
