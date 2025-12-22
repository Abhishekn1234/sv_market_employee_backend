import { CategoriesDocument, CategoriesDTO, CategoriesEntity } from '@faizudheen/shared';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class CategoriesService {
    constructor(
        @InjectModel(CategoriesEntity.name)
        private readonly categoriesModel: Model<CategoriesDocument>
    ){}

    async getCategories(): Promise<CategoriesDTO[]> {
        return (await this.categoriesModel.find()).map((category) => new CategoriesDTO(category));
    }
}
