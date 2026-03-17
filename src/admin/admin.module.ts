import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { AdminPagesController } from './admin-pages.controller';
import { AdminSectionsController } from './admin-sections.controller';
import { AdminPostsController } from './admin-posts.controller';
import { AdminSiteConfigsController } from './admin-site-configs.controller';
import { AdminDashboardController } from './admin-dashboard.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Page, Section, Post, SiteConfig])],
  controllers: [
    AdminPagesController,
    AdminSectionsController,
    AdminPostsController,
    AdminSiteConfigsController,
    AdminDashboardController,
  ],
})
export class AdminModule {}
