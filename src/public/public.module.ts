import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';
import { PublicController } from './public.controller';
import { PublicService } from './public.service';

@Module({
  imports: [TypeOrmModule.forFeature([Page, Section, Post, SiteConfig])],
  controllers: [PublicController],
  providers: [PublicService],
})
export class PublicModule {}
