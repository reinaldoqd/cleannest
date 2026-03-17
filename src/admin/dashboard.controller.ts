import { Controller, Get, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('admin/dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(
    @InjectRepository(Page) private readonly pageRepo: Repository<Page>,
    @InjectRepository(Post) private readonly postRepo: Repository<Post>,
    @InjectRepository(SiteConfig) private readonly configRepo: Repository<SiteConfig>,
  ) {}

  @Get()
  async getCounts() {
    const pages = await this.pageRepo.count();
    const posts = await this.postRepo.count();
    const configs = await this.configRepo.count();
    return { pages, posts, configs };
  }
}
