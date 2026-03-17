import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { marked } from 'marked';
import { Page } from '../entities/page.entity';
import { Section } from '../entities/section.entity';
import { Post } from '../entities/post.entity';
import { SiteConfig } from '../entities/site-config.entity';

@Injectable()
export class PublicService {
  constructor(
    @InjectRepository(Page) private readonly pageRepo: Repository<Page>,
    @InjectRepository(Section) private readonly sectionRepo: Repository<Section>,
    @InjectRepository(Post) private readonly postRepo: Repository<Post>,
    @InjectRepository(SiteConfig) private readonly configRepo: Repository<SiteConfig>,
  ) {}

  private async getConfigMap() {
    const configs = await this.configRepo.find();
    return configs.reduce((acc, c) => {
      acc[c.key] = c.value;
      return acc;
    }, {} as Record<string, string>);
  }

  async renderPage(slug: string) {
    const page = await this.pageRepo.findOne({ where: { slug } });
    if (!page) throw new NotFoundException();
    const sections = await this.sectionRepo.find({
      where: { pageId: page.id, visible: true },
      order: { order: 'ASC' },
    });
    const config = await this.getConfigMap();

    const sectionsHtml = sections
      .map((s) => {
        if (s.type === 'image') {
          return `<section><h2>${s.title || ''}</h2><img src="${s.imageUrl || ''}" alt="${s.title || ''}"></section>`;
        }
        if (s.type === 'cta') {
          return `<section><h2>${s.title || ''}</h2><p>${s.content || ''}</p><a class="btn" href="${s.ctaUrl || '#'}">${s.ctaLabel || 'Ação'}</a></section>`;
        }
        return `<section><h2>${s.title || ''}</h2><p>${s.content || ''}</p></section>`;
      })
      .join('\n');

    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>${page.title} - ${config.siteName || 'Site'}</title>
<meta name="description" content="${page.metaDescription || ''}">
<style>
body{font-family:Arial, sans-serif;margin:0;padding:0;color:#222}
header{padding:40px;background:#f5f5f5;text-align:center}
section{padding:24px;border-bottom:1px solid #eee}
.btn{display:inline-block;padding:10px 16px;background:${config.primaryColor || '#2f6fed'};color:#fff;text-decoration:none;border-radius:4px}
</style>
</head>
<body>
<header>
<h1>${page.heroTitle || page.title}</h1>
<p>${page.heroSubtitle || ''}</p>
${page.heroCtaText ? `<a class="btn" href="${page.heroCtaUrl || '#'}">${page.heroCtaText}</a>` : ''}
</header>
<main>
${sectionsHtml}
</main>
</body>
</html>
`;
  }

  async renderBlogList() {
    const posts = await this.postRepo.find({
      where: { published: true },
      order: { publishedAt: 'DESC' },
    });
    const config = await this.getConfigMap();
    const list = posts
      .map(
        (p) => `<article><h2><a href="/blog/${p.slug}">${p.title}</a></h2><p>${p.excerpt || ''}</p></article>`,
      )
      .join('\n');

    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Blog - ${config.siteName || 'Site'}</title>
<style>
body{font-family:Arial, sans-serif;margin:0;padding:24px}
article{margin-bottom:20px}
a{text-decoration:none;color:#2f6fed}
</style>
</head>
<body>
<h1>Blog</h1>
${list}
</body>
</html>
`;
  }

  async renderBlogPost(slug: string) {
    const post = await this.postRepo.findOne({ where: { slug, published: true } });
    if (!post) throw new NotFoundException();
    const config = await this.getConfigMap();
    const html = marked.parse(post.body || '');
    return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>${post.title} - ${config.siteName || 'Site'}</title>
<style>
body{font-family:Arial, sans-serif;margin:0;padding:24px}
h1{margin-bottom:8px}
</style>
</head>
<body>
<a href="/blog">← Voltar</a>
<h1>${post.title}</h1>
<div>${html}</div>
</body>
</html>
`;
  }
}
