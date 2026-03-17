import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { PublicController } from './public.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Page, Section, Post])],
  controllers: [PublicController],
})
export class PublicModule {}
