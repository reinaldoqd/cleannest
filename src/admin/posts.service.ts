import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';

@Injectable()
export class PostsService {
  constructor(@InjectRepository(Post) private readonly postsRepo: Repository<Post>) {}

  findAll() {
    return this.postsRepo.find({ order: { createdAt: 'DESC' } });
  }

  create(data: Partial<Post>) {
    const post = this.postsRepo.create(data);
    return this.postsRepo.save(post);
  }

  async update(id: number, data: Partial<Post>) {
    await this.postsRepo.update({ id }, data);
    return this.postsRepo.findOne({ where: { id } });
  }

  remove(id: number) {
    return this.postsRepo.delete({ id });
  }

  async togglePublish(id: number) {
    const post = await this.postsRepo.findOne({ where: { id } });
    if (!post) return null;
    const nextPublished = !post.published;
    post.published = nextPublished;
    post.publishedAt = nextPublished ? new Date() : null;
    return this.postsRepo.save(post);
  }
}
