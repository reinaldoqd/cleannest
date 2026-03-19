import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Session } from './session.entity';
import { v4 as uuid } from 'uuid';

const INACTIVITY_MINUTES = 15;
const REFRESH_DAYS = 7;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    @InjectRepository(Session)
    private readonly sessionRepo: Repository<Session>,
  ) {}

  async register(dto: RegisterDto) {
    if (!PASSWORD_REGEX.test(dto.password)) {
      throw new BadRequestException('Senha inválida');
    }
    const user = await this.usersService.createUser(dto.email, dto.password);
    return { id: user.id, email: user.email, role: user.role };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.validateCredentials(dto.email, dto.password);
    if (!user) throw new UnauthorizedException('Credenciais inválidas');

    await this.sessionRepo.delete({ userId: user.id });

    const tokenId = uuid();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + INACTIVITY_MINUTES * 60_000);
    const refreshExpiresAt = new Date(now.getTime() + REFRESH_DAYS * 24 * 60 * 60_000);

    await this.sessionRepo.save({
      tokenId,
      userId: user.id,
      lastActivity: now,
      expiresAt,
      refreshExpiresAt,
    });

    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
      tokenId,
    });

    return { accessToken };
  }

  async logout(tokenId: string) {
    await this.sessionRepo.delete({ tokenId });
    return { success: true };
  }

  async getMe(userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new UnauthorizedException();
    return { id: user.id, email: user.email, role: user.role };
  }

  async validateSession(tokenId: string) {
    const session = await this.sessionRepo.findOne({ where: { tokenId } });
    if (!session) throw new UnauthorizedException();

    const now = new Date();
    if (session.refreshExpiresAt < now) {
      await this.sessionRepo.delete({ tokenId });
      throw new UnauthorizedException();
    }

    if (session.expiresAt < now) {
      await this.sessionRepo.delete({ tokenId });
      throw new UnauthorizedException();
    }

    session.lastActivity = now;
    session.expiresAt = new Date(now.getTime() + INACTIVITY_MINUTES * 60_000);
    await this.sessionRepo.save(session);

    return session;
  }
}
