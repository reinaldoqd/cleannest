import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';

@Injectable()
export class PagesService {
  constructor(@InjectRepository(Page) private readonly repo: Repository<Page>) {}

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const page = await this.repo.findOne({ where: { id } });
    if (!page) throw new NotFoundException();
    return page;
  }

  async create(data: Partial<Page>) {
    if (!data.title || !data.slug) {
      throw new BadRequestException('title e slug são obrigatórios');
    }
    const page = this.repo.create(data);
    return this.repo.save(page);
  }

  async update(id: number, data: Partial<Page>) {
    const page = await this.findOne(id);
    Object.assign(page, data);
    return this.repo.save(page);
  }

  async remove(id: number) {
    const page = await this.findOne(id);
    return this.repo.remove(page);
  }
}
