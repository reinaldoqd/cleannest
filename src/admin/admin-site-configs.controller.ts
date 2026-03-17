import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteConfig } from '../entities/site-config.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/site-configs')
export class AdminSiteConfigsController {
  constructor(@InjectRepository(SiteConfig) private readonly repo: Repository<SiteConfig>) {}

  @Get()
  list() {
    return this.repo.find({ order: { key: 'ASC' } });
  }

  @Post()
  create(@Body() body: Partial<SiteConfig>) {
    const item = this.repo.create(body);
    return this.repo.save(item);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: Partial<SiteConfig>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }
}
