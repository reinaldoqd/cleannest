import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { SiteConfig } from '../entities/site-config.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    @InjectRepository(Page) private readonly pageRepo: Repository<Page>,
    @InjectRepository(Section) private readonly sectionRepo: Repository<Section>,
    @InjectRepository(SiteConfig) private readonly configRepo: Repository<SiteConfig>,
  ) {}

  async onApplicationBootstrap() {
    const adminEmail = 'admin@cms.local';
    const user = await this.userRepo.findOne({ where: { email: adminEmail } });
    if (!user) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      await this.userRepo.save({ email: adminEmail, passwordHash });
    }

    const home = await this.pageRepo.findOne({ where: { slug: 'home' } });
    if (!home) {
      const page = await this.pageRepo.save({
        slug: 'home',
        title: 'Home',
        metaDescription: 'Página inicial',
        heroTitle: 'Bem-vindo ao CMS',
        heroSubtitle: 'Gerencie seu conteúdo com simplicidade',
        heroCtaText: 'Saiba mais',
        heroCtaUrl: '/blog',
      });
      await this.sectionRepo.save({
        pageId: page.id,
        order: 1,
        type: 'text',
        title: 'Seção Inicial',
        content: 'Conteúdo inicial da landing page.',
        visible: true,
      });
    }

    const siteName = await this.configRepo.findOne({ where: { key: 'siteName' } });
    if (!siteName) {
      await this.configRepo.save({ key: 'siteName', value: 'Clean Nest CMS' });
    }
    const primaryColor = await this.configRepo.findOne({
      where: { key: 'primaryColor' },
    });
    if (!primaryColor) {
      await this.configRepo.save({ key: 'primaryColor', value: '#2f6fed' });
    }
  }
}
