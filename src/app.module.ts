import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { PublicController } from './public/public.controller';
import { User } from './entities/user.entity';
import { Page } from './entities/page.entity';
import { Section } from './entities/section.entity';
import { Post } from './entities/post.entity';
import { SiteConfig } from './entities/site-config.entity';
import { SeedService } from './admin/seed.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User, Page, Section, Post, SiteConfig],
      synchronize: true
    }),
    AuthModule,
    AdminModule
  ],
  controllers: [PublicController],
  providers: [SeedService]
})
export class AppModule {}
