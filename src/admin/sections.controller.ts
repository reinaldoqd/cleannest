import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Section } from '../entities/section.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/sections')
export class SectionsController {
  constructor(@InjectRepository(Section) private repo: Repository<Section>) {}

  @Get()
  findAll() {
    return this.repo.find({ order: { order: 'ASC' } });
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Post()
  create(@Body() body: Partial<Section>) {
    const section = this.repo.create(body);
    return this.repo.save(section);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() body: Partial<Section>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }

  @Patch('reorder')
  async reorder(@Body() body: { id: number; order: number }[]) {
    const ids = body.map((b) => b.id);
    const sections = await this.repo.findBy({ id: In(ids) });
    for (const s of sections) {
      const newOrder = body.find((b) => b.id === s.id);
      if (newOrder) s.order = newOrder.order;
    }
    return this.repo.save(sections);
  }
}
