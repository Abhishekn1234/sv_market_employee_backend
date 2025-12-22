import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CategoriesDTO, JwtAuthGuard } from '@faizudheen/shared';

@ApiTags('Categories')
@ApiBearerAuth()
@Controller('categories')
@UseGuards(JwtAuthGuard)
export class CategoriesController {
    constructor(private readonly categoriesService: CategoriesService) { }

    @Get()
    @ApiOperation({ summary: 'Get all categories' })
    @ApiResponse({ status: 200, description: 'Categories retrieved successfully', type: [CategoriesDTO] })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async getCategories(): Promise<CategoriesDTO[]> {
        return this.categoriesService.getCategories();
    }
}
