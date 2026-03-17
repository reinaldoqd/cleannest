import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Section } from '../entities/section.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/sections')
export class AdminSectionsController {
  constructor(@InjectRepository(Section) private readonly repo: Repository<Section>) {}

  @Get()
  list() {
    return this.repo.find({ order: { order: 'ASC' } });
  }

  @Post()
  create(@Body() body: Partial<Section>) {
    const section = this.repo.create(body);
    return this.repo.save(section);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: Partial<Section>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }

  @Patch('reorder')
  async reorder(@Body() items: { id: number; order: number }[]) {
    for (const item of items) {
      await this.repo.update({ id: Number(item.id) }, { order: item.order });
    }
    return { status: 'ok' };
  }
}
