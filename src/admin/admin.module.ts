import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { PagesController } from './pages.controller';
import { PagesService } from './pages.service';
import { SectionsController } from './sections.controller';
import { SectionsService } from './sections.service';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { SiteConfigController } from './site-config.controller';
import { SiteConfigService } from './site-config.service';
import { DashboardController } from './dashboard.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Page, Section, Post, SiteConfig])],
  controllers: [
    PagesController,
    SectionsController,
    PostsController,
    SiteConfigController,
    DashboardController,
  ],
  providers: [PagesService, SectionsService, PostsService, SiteConfigService],
})
export class AdminModule {}
