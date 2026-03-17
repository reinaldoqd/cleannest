import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../entities/user.entity';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Page) private pagesRepo: Repository<Page>,
    @InjectRepository(Section) private sectionsRepo: Repository<Section>,
  ) {}

  async onModuleInit() {
    await this.seedAdmin();
    await this.seedHomePage();
  }

  private async seedAdmin() {
    const existing = await this.usersRepo.findOne({
      where: { email: 'admin@cms.local' },
    });
    if (existing) return;
    const user = this.usersRepo.create({
      email: 'admin@cms.local',
      passwordHash: await bcrypt.hash('admin123', 10),
    });
    await this.usersRepo.save(user);
  }

  private async seedHomePage() {
    const existing = await this.pagesRepo.findOne({ where: { slug: 'home' } });
    if (existing) return;
    const page = this.pagesRepo.create({
      slug: 'home',
      title: 'Home',
      metaDescription: 'Página inicial',
      heroTitle: 'Bem-vindo ao CMS',
      heroSubtitle: 'Landing page gerada no servidor',
      heroCtaText: 'Saiba mais',
      heroCtaUrl: '/blog',
    });
    const saved = await this.pagesRepo.save(page);
    const sections = [
      this.sectionsRepo.create({
        pageId: saved.id,
        order: 1,
        type: 'text',
        title: 'Seção 1',
        content: 'Conteúdo da seção 1',
        visible: true,
      }),
      this.sectionsRepo.create({
        pageId: saved.id,
        order: 2,
        type: 'cta',
        title: 'Chamada',
        ctaLabel: 'Contato',
        ctaUrl: '/blog',
        visible: true,
      }),
    ];
    await this.sectionsRepo.save(sections);
  }
}
