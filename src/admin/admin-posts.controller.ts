import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post as BlogPost } from '../entities/post.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/posts')
export class AdminPostsController {
  constructor(@InjectRepository(BlogPost) private readonly repo: Repository<BlogPost>) {}

  @Get()
  list() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  @Post()
  create(@Body() body: Partial<BlogPost>) {
    const post = this.repo.create(body);
    return this.repo.save(post);
  }

  @Patch(':id')
  async update(@Param('id') id: number, @Body() body: Partial<BlogPost>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }

  @Patch(':id/publish')
  async publish(@Param('id') id: number) {
    const post = await this.repo.findOne({ where: { id: Number(id) } });
    if (!post) return { error: 'Post não encontrado' };
    const published = !post.published;
    await this.repo.update({ id: Number(id) }, { published, publishedAt: published ? new Date() : null });
    return this.repo.findOne({ where: { id: Number(id) } });
  }
}
