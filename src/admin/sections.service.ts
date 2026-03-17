import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Section } from '../entities/section.entity';

@Injectable()
export class SectionsService {
  constructor(@InjectRepository(Section) private readonly sectionsRepo: Repository<Section>) {}

  findAll(pageId?: number) {
    if (pageId) {
      return this.sectionsRepo.find({ where: { pageId }, order: { order: 'ASC' } });
    }
    return this.sectionsRepo.find({ order: { order: 'ASC' } });
  }

  create(data: Partial<Section>) {
    const section = this.sectionsRepo.create(data);
    return this.sectionsRepo.save(section);
  }

  async update(id: number, data: Partial<Section>) {
    await this.sectionsRepo.update({ id }, data);
    return this.sectionsRepo.findOne({ where: { id } });
  }

  remove(id: number) {
    return this.sectionsRepo.delete({ id });
  }

  async reorder(items: { id: number; order: number }[]) {
    for (const item of items) {
      await this.sectionsRepo.update({ id: item.id }, { order: item.order });
    }
    return { success: true };
  }
}
