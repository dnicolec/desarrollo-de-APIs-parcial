import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from '../services/service.entity';

@ApiTags('Public')
@Controller('public')
export class PublicController {
  constructor(
    @InjectRepository(Service)
    private serviceRepo: Repository<Service>,
  ) {}

  @ApiOperation({ summary: 'Listar todos los servicios disponibles' })
  @Get('services')
  async findAll() {
    const services = await this.serviceRepo.find();
    return services.map((s) => ({
      title: s.title,
      category: s.category,
      price: s.price,
      provider: s.provider.name,
    }));
  }
}
