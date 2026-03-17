import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteConfig } from '../entities/site-config.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/site-configs')
export class SiteConfigsController {
  constructor(@InjectRepository(SiteConfig) private repo: Repository<SiteConfig>) {}

  @Get()
  findAll() {
    return this.repo.find();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Post()
  create(@Body() body: Partial<SiteConfig>) {
    const config = this.repo.create(body);
    return this.repo.save(config);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() body: Partial<SiteConfig>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }
}
