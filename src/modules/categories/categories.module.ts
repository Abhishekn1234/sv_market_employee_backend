import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { CategoriesEntity, CategoriesSchema } from '@faizudheen/shared';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CategoriesEntity.name, schema: CategoriesSchema }
    ])
  ],
  providers: [CategoriesService],
  controllers: [CategoriesController]
})
export class CategoriesModule {}
