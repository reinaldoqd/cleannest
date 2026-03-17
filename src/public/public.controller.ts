import { Controller, Get, Param } from '@nestjs/common';
import { PublicService } from './public.service';

@Controller()
export class PublicController {
  constructor(private readonly service: PublicService) {}

  @Get('blog')
  blogList() {
    return this.service.renderBlogList();
  }

  @Get('blog/:slug')
  blogPost(@Param('slug') slug: string) {
    return this.service.renderBlogPost(slug);
  }

  @Get(':slug')
  page(@Param('slug') slug: string) {
    return this.service.renderPage(slug);
  }
}
