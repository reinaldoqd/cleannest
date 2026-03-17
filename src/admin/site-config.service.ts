import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteConfig } from '../entities/site-config.entity';

@Injectable()
export class SiteConfigService {
  constructor(@InjectRepository(SiteConfig) private readonly configsRepo: Repository<SiteConfig>) {}

  findAll() {
    return this.configsRepo.find();
  }

  create(data: Partial<SiteConfig>) {
    const config = this.configsRepo.create(data);
    return this.configsRepo.save(config);
  }

  async update(id: number, data: Partial<SiteConfig>) {
    await this.configsRepo.update({ id }, data);
    return this.configsRepo.findOne({ where: { id } });
  }

  remove(id: number) {
    return this.configsRepo.delete({ id });
  }
}
