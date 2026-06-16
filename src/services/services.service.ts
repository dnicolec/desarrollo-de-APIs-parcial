import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private serviceRepo: Repository<Service>,
  ) {}

  async findAll() {
    return this.serviceRepo.find();
  }

  async create(data: Partial<Service>, userId: number) {
    const service = this.serviceRepo.create({
      ...data,
      provider: { id: userId },
    });
    return this.serviceRepo.save(service);
  }
}
