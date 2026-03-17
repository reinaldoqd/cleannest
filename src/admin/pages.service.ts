import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';

@Injectable()
export class PagesService {
  constructor(@InjectRepository(Page) private readonly pagesRepo: Repository<Page>) {}

  findAll() {
    return this.pagesRepo.find();
  }

  async findOne(id: number) {
    const page = await this.pagesRepo.findOne({ where: { id } });
    if (!page) throw new NotFoundException();
    return page;
  }

  create(data: Partial<Page>) {
    const page = this.pagesRepo.create(data);
    return this.pagesRepo.save(page);
  }

  async update(id: number, data: Partial<Page>) {
    await this.pagesRepo.update({ id }, data);
    return this.findOne(id);
  }

  remove(id: number) {
    return this.pagesRepo.delete({ id });
  }
}
