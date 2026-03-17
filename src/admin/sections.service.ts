import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Section } from '../entities/section.entity';

@Injectable()
export class SectionsService {
  constructor(
    @InjectRepository(Section) private readonly repo: Repository<Section>,
  ) {}

  findAll() {
    return this.repo.find({ order: { order: 'ASC' } });
  }

  async findOne(id: number) {
    const section = await this.repo.findOne({ where: { id } });
    if (!section) throw new NotFoundException();
    return section;
  }

  async create(data: Partial<Section>) {
    if (!data.pageId) throw new BadRequestException('pageId obrigatório');
    const section = this.repo.create({
      ...data,
      visible: data.visible ?? true,
      order: data.order ?? 0,
    });
    return this.repo.save(section);
  }

  async update(id: number, data: Partial<Section>) {
    const section = await this.findOne(id);
    Object.assign(section, data);
    return this.repo.save(section);
  }

  async reorder(items: { id: number; order: number }[]) {
    for (const item of items) {
      await this.repo.update(item.id, { order: item.order });
    }
    return { ok: true };
  }

  async remove(id: number) {
    const section = await this.findOne(id);
    return this.repo.remove(section);
  }
}
