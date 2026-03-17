import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { User } from './entities/user.entity';
import { Page } from './entities/page.entity';
import { Section } from './entities/section.entity';
import { Post } from './entities/post.entity';
import { SiteConfig } from './entities/site-config.entity';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { PublicModule } from './public/public.module';
import { SeedService } from './seed/seed.service';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'public'),
      serveRoot: '/admin',
      renderPath: '/admin',
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'cms.sqlite',
      entities: [User, Page, Section, Post, SiteConfig],
      synchronize: true,
    }),
    AuthModule,
    AdminModule,
    PublicModule,
  ],
  providers: [SeedService],
})
export class AppModule {}
