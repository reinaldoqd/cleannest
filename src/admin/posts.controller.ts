import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post as PostEntity } from '../entities/post.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('admin/posts')
export class PostsController {
  constructor(@InjectRepository(PostEntity) private repo: Repository<PostEntity>) {}

  @Get()
  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Post()
  create(@Body() body: Partial<PostEntity>) {
    const post = this.repo.create(body);
    return this.repo.save(post);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() body: Partial<PostEntity>) {
    await this.repo.update({ id: Number(id) }, body);
    return this.repo.findOne({ where: { id: Number(id) } });
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.repo.delete({ id: Number(id) });
  }

  @Patch(':id/publish')
  async togglePublish(@Param('id') id: number) {
    const post = await this.repo.findOne({ where: { id: Number(id) } });
    if (!post) return null;
    post.published = !post.published;
    post.publishedAt = post.published ? new Date() : null;
    return this.repo.save(post);
  }
}
