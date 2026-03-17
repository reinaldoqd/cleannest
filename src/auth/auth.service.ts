import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userRepo.findOne({ where: { email } });
    if (!user) return null;
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return null;
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    if (!user) return null;
    const payload = { sub: user.id, email: user.email };
    return { token: this.jwtService.sign(payload) };
  }

  async seedAdmin() {
    const email = 'admin@cms.local';
    const exists = await this.userRepo.findOne({ where: { email } });
    if (exists) return;
    const passwordHash = await bcrypt.hash('admin123', 10);
    const user = this.userRepo.create({ email, passwordHash });
    await this.userRepo.save(user);
  }
}
