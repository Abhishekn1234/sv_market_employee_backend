import { JwtAuthGuard, ServiceTier } from '@faizudheen/shared';
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { ServiceTierDTO } from './dto/service-tier.dto';

@ApiTags('Services')
@ApiBearerAuth()
@Controller('services')
@UseGuards(JwtAuthGuard)
export class ServicesController {
    constructor(
        private readonly servicesService: ServicesService
    ) { }

    @Get('service-tiers')
    @ApiOperation({ summary: 'Get all service tiers' })
    @ApiResponse({ status: 200, description: 'Service tiers retrieved successfully', type: [ServiceTierDTO] })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    async getServiceTier(): Promise<ServiceTierDTO[]> {
        return this.servicesService.getServiceTier();
    }
}
