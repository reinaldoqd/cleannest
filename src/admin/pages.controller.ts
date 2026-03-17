import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/pages')
export class PagesController {
  constructor(@InjectRepository(Page) private repo: Repository<Page>) {}

  @Get()
  findAll() {
    return this.repo.find();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Post()
  create(@Body() body: Partial<Page>) {
    const page = this.repo.create(body);
    return this.repo.save(page);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() body: Partial<Page>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }
}
