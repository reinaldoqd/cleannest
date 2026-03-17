import { Controller, Get, Param, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { marked } from 'marked';
import { Response } from 'express';

@Controller()
export class PublicController {
  constructor(
    @InjectRepository(Page) private readonly pagesRepo: Repository<Page>,
    @InjectRepository(Section) private readonly sectionsRepo: Repository<Section>,
    @InjectRepository(Post) private readonly postsRepo: Repository<Post>
  ) {}

  @Get('blog')
  async blog(@Res() res: Response) {
    const posts = await this.postsRepo.find({ where: { published: true }, order: { publishedAt: 'DESC' } });
    const items = posts
      .map(
        (p) => `
      <article>
        <h2><a href="/blog/${p.slug}">${p.title}</a></h2>
        <p>${p.excerpt || ''}</p>
      </article>
    `
      )
      .join('');
    const html = this.layout('Blog', `<h1>Blog</h1>${items}`);
    res.send(html);
  }

  @Get('blog/:slug')
  async post(@Param('slug') slug: string, @Res() res: Response) {
    const post = await this.postsRepo.findOne({ where: { slug, published: true } });
    if (!post) {
      res.status(404).send(this.layout('Não encontrado', `<h1>Post não encontrado</h1>`));
      return;
    }
    const body = marked.parse(post.body || '');
    const html = this.layout(post.title, `<h1>${post.title}</h1>${body}`);
    res.send(html);
  }

  @Get(':slug')
  async page(@Param('slug') slug: string, @Res() res: Response) {
    const page = await this.pagesRepo.findOne({ where: { slug } });
    if (!page) {
      res.status(404).send(this.layout('Não encontrado', `<h1>Página não encontrada</h1>`));
      return;
    }
    const sections = await this.sectionsRepo.find({
      where: { pageId: page.id, visible: true },
      order: { order: 'ASC' }
    });

    const sectionsHtml = sections
      .map((s) => {
        if (s.type === 'image') {
          return `<section><h2>${s.title || ''}</h2><img src="${s.imageUrl || ''}" alt="${s.title || ''}"/></section>`;
        }
        if (s.type === 'cta') {
          return `<section><h2>${s.title || ''}</h2><p>${s.content || ''}</p><a href="${s.ctaUrl || '#'}">${s.ctaLabel || 'Saiba Mais'}</a></section>`;
        }
        return `<section><h2>${s.title || ''}</h2><p>${s.content || ''}</p></section>`;
      })
      .join('');

    const hero = `
      <header>
        <h1>${page.heroTitle || page.title}</h1>
        <p>${page.heroSubtitle || ''}</p>
        ${page.heroCtaText ? `<a href="${page.heroCtaUrl || '#'}">${page.heroCtaText}</a>` : ''}
      </header>
    `;

    const html = this.layout(page.title, `${hero}${sectionsHtml}`);
    res.send(html);
  }

  private layout(title: string, body: string) {
    return `
      <!doctype html>
      <html lang="pt-BR">
      <head>
        <meta charset="utf-8"/>
        <title>${title}</title>
        <meta name="viewport" content="width=device-width,initial-scale=1"/>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
          header { padding: 40px 0; }
          section { margin-bottom: 24px; }
          a { color: #2b6cb0; text-decoration: none; }
        </style>
      </head>
      <body>
        ${body}
      </body>
      </html>
    `;
  }
}
