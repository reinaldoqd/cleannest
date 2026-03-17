import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { SiteConfig } from '../entities/site-config.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
    @InjectRepository(Page) private readonly pagesRepo: Repository<Page>,
    @InjectRepository(Section) private readonly sectionsRepo: Repository<Section>,
    @InjectRepository(SiteConfig) private readonly configsRepo: Repository<SiteConfig>
  ) {}

  async onModuleInit() {
    const admin = await this.usersRepo.findOne({ where: { email: 'admin@cms.local' } });
    if (!admin) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      await this.usersRepo.save({ email: 'admin@cms.local', passwordHash });
    }

    const home = await this.pagesRepo.findOne({ where: { slug: 'home' } });
    if (!home) {
      const page = await this.pagesRepo.save({
        slug: 'home',
        title: 'Home',
        metaDescription: 'Landing page inicial',
        heroTitle: 'Bem-vindo ao CMS',
        heroSubtitle: 'Gerencie seu conteúdo com simplicidade',
        heroCtaText: 'Saiba Mais',
        heroCtaUrl: '/blog'
      });

      await this.sectionsRepo.save([
        {
          pageId: page.id,
          order: 1,
          type: 'text',
          title: 'Sobre',
          content: 'Conteúdo inicial da landing page.',
          visible: true
        },
        {
          pageId: page.id,
          order: 2,
          type: 'cta',
          title: 'Call to Action',
          content: 'Entre em contato para saber mais.',
          ctaLabel: 'Contato',
          ctaUrl: '/blog',
          visible: true
        }
      ]);
    }

    const siteName = await this.configsRepo.findOne({ where: { key: 'site_name' } });
    if (!siteName) {
      await this.configsRepo.save({ key: 'site_name', value: 'Clean Nest CMS' });
    }
  }
}
