import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { User } from '../entities/user.entity';
import { PagesController } from './pages.controller';
import { PagesService } from './pages.service';
import { SectionsController } from './sections.controller';
import { SectionsService } from './sections.service';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { SiteConfigController } from './site-config.controller';
import { SiteConfigService } from './site-config.service';
import { DashboardController } from './dashboard.controller';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([Page, Section, Post, SiteConfig, User])],
  controllers: [
    PagesController,
    SectionsController,
    PostsController,
    SiteConfigController,
    DashboardController
  ],
  providers: [PagesService, SectionsService, PostsService, SiteConfigService, SeedService]
})
export class AdminModule {}
