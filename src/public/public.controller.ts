import { Controller, Get, Param, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Response } from 'express';
import { Repository } from 'typeorm';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { marked } from 'marked';

@Controller()
export class PublicController {
  constructor(
    @InjectRepository(Page) private readonly pages: Repository<Page>,
    @InjectRepository(Section) private readonly sections: Repository<Section>,
    @InjectRepository(Post) private readonly posts: Repository<Post>,
  ) {}

  @Get('blog')
  async blog(@Res() res: Response) {
    const posts = await this.posts.find({ where: { published: true }, order: { publishedAt: 'DESC' } });
    const html = `
      <html>
        <head><title>Blog</title></head>
        <body>
          <h1>Blog</h1>
          <ul>
            ${posts.map(p => `<li><a href="/blog/${p.slug}">${p.title}</a><p>${p.excerpt || ''}</p></li>`).join('')}
          </ul>
        </body>
      </html>
    `;
    return res.send(html);
  }

  @Get('blog/:slug')
  async blogPost(@Param('slug') slug: string, @Res() res: Response) {
    const post = await this.posts.findOne({ where: { slug, published: true } });
    if (!post) return res.status(404).send('Post não encontrado');
    const html = `
      <html>
        <head><title>${post.title}</title></head>
        <body>
          <h1>${post.title}</h1>
          <div>${marked.parse(post.body || '')}</div>
        </body>
      </html>
    `;
    return res.send(html);
  }

  @Get(':slug')
  async page(@Param('slug') slug: string, @Res() res: Response) {
    const page = await this.pages.findOne({ where: { slug } });
    if (!page) return res.status(404).send('Página não encontrada');

    const sections = await this.sections.find({
      where: { pageId: page.id, visible: true },
      order: { order: 'ASC' },
    });

    const sectionsHtml = sections.map(s => {
      if (s.type === 'image') return `<section><h2>${s.title || ''}</h2><img src="${s.imageUrl || ''}" /></section>`;
      if (s.type === 'cta') return `<section><h2>${s.title || ''}</h2><p>${s.content || ''}</p><a href="${s.ctaUrl || '#'}">${s.ctaLabel || 'Saiba mais'}</a></section>`;
      return `<section><h2>${s.title || ''}</h2><p>${s.content || ''}</p></section>`;
    }).join('');

    const html = `
      <html>
        <head>
          <title>${page.title}</title>
          <meta name="description" content="${page.metaDescription || ''}">
        </head>
        <body>
          <header>
            <h1>${page.heroTitle || page.title}</h1>
            <p>${page.heroSubtitle || ''}</p>
            ${page.heroCtaText ? `<a href="${page.heroCtaUrl || '#'}">${page.heroCtaText}</a>` : ''}
          </header>
          ${sectionsHtml}
        </body>
      </html>
    `;
    return res.send(html);
  }
}
