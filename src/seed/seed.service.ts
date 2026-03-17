import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthService } from '../auth/auth.service';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    private readonly auth: AuthService,
    @InjectRepository(Page) private readonly pages: Repository<Page>,
    @InjectRepository(Section) private readonly sections: Repository<Section>,
  ) {}

  async onModuleInit() {
    await this.auth.seedAdmin();

    const home = await this.pages.findOne({ where: { slug: 'home' } });
    if (!home) {
      const page = await this.pages.save(this.pages.create({
        slug: 'home',
        title: 'Home',
        metaDescription: 'Landing Page',
        heroTitle: 'Bem-vindo ao CMS',
        heroSubtitle: 'Conteúdo dinâmico com NestJS',
        heroCtaText: 'Saiba mais',
        heroCtaUrl: '/blog',
      }));

      await this.sections.save(this.sections.create({
        pageId: page.id,
        order: 1,
        type: 'text',
        title: 'Seção Inicial',
        content: 'Conteúdo inicial da landing page.',
        visible: true,
      }));
    }
  }
}
