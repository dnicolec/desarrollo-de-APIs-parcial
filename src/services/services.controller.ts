import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
  constructor(private servicesService: ServicesService) {}

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Publicar un nuevo servicio (requiere token)' })
  @UseGuards(AuthGuard)
  @Post()
  create(@Body() body: CreateServiceDto, @Req() req: Record<string, any>) {
    const userId = req['user'].sub;
    return this.servicesService.create(body, userId);
  }
}
