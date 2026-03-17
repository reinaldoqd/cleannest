import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/pages')
export class AdminPagesController {
  constructor(@InjectRepository(Page) private readonly repo: Repository<Page>) {}

  @Get()
  list() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  @Get(':id')
  get(@Param('id') id: number) {
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Post()
  create(@Body() body: Partial<Page>) {
    const page = this.repo.create(body);
    return this.repo.save(page);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: Partial<Page>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }
}
