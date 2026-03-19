import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './user.entity';

const SALT_ROUNDS = 10;

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.ensureInitialAdmin();
  }

  async createUser(email: string, password: string, role: UserRole = 'user') {
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) {
      throw new Error('Email já cadastrado');
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    return this.userRepo.save({ email, passwordHash, role });
  }

  async validateCredentials(email: string, password: string) {
    const user = await this.userRepo.findOne({ where: { email } });
    if (!user) return null;
    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return null;
    return user;
  }

  async findById(id: string) {
    return this.userRepo.findOne({ where: { id } });
  }

  private async ensureInitialAdmin() {
    const count = await this.userRepo.count();
    if (count > 0) return;

    const email = process.env.ADMIN_EMAIL || 'admin@local';
    const password = process.env.ADMIN_PASSWORD || 'Admin1234';
    await this.createUser(email, password, 'admin');
  }
}
