import { Controller, Get, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/dashboard')
export class AdminDashboardController {
  constructor(
    @InjectRepository(Page) private readonly pages: Repository<Page>,
    @InjectRepository(Post) private readonly posts: Repository<Post>,
    @InjectRepository(SiteConfig) private readonly configs: Repository<SiteConfig>,
  ) {}

  @Get('summary')
  async summary() {
    const pages = await this.pages.count();
    const posts = await this.posts.count();
    const configs = await this.configs.count();
    return { pages, posts, configs };
  }
}
