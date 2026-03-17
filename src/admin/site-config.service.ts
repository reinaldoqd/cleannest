import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteConfig } from '../entities/site-config.entity';

@Injectable()
export class SiteConfigService {
  constructor(
    @InjectRepository(SiteConfig) private readonly repo: Repository<SiteConfig>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  async create(data: Partial<SiteConfig>) {
    if (!data.key || data.value === undefined) {
      throw new BadRequestException('key e value são obrigatórios');
    }
    const item = this.repo.create(data);
    return this.repo.save(item);
  }

  async update(id: number, data: Partial<SiteConfig>) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException();
    Object.assign(item, data);
    return this.repo.save(item);
  }

  async remove(id: number) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException();
    return this.repo.remove(item);
  }
}
