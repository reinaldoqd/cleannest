import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';

@Injectable()
export class PostsService {
  constructor(@InjectRepository(Post) private readonly repo: Repository<Post>) {}

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number) {
    const post = await this.repo.findOne({ where: { id } });
    if (!post) throw new NotFoundException();
    return post;
  }

  async create(data: Partial<Post>) {
    if (!data.title || !data.slug || !data.body) {
      throw new BadRequestException('title, slug e body são obrigatórios');
    }
    const post = this.repo.create({
      ...data,
      published: data.published ?? false,
    });
    return this.repo.save(post);
  }

  async update(id: number, data: Partial<Post>) {
    const post = await this.findOne(id);
    Object.assign(post, data);
    return this.repo.save(post);
  }

  async togglePublish(id: number) {
    const post = await this.findOne(id);
    post.published = !post.published;
    post.publishedAt = post.published ? new Date() : null;
    return this.repo.save(post);
  }

  async remove(id: number) {
    const post = await this.findOne(id);
    return this.repo.remove(post);
  }
}
