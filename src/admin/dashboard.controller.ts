import { Controller, Get, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/dashboard')
export class DashboardController {
  constructor(
    @InjectRepository(Page) private readonly pagesRepo: Repository<Page>,
    @InjectRepository(Post) private readonly postsRepo: Repository<Post>,
    @InjectRepository(SiteConfig) private readonly configsRepo: Repository<SiteConfig>
  ) {}

  @Get()
  async getCounts() {
    const pages = await this.pagesRepo.count();
    const posts = await this.postsRepo.count();
    const configs = await this.configsRepo.count();
    return { pages, posts, configs };
  }
}
