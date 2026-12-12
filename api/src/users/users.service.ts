import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { hash } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterUserDto } from './dto/register-user.dto.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: RegisterUserDto) {
    const passwordHash = await hash(dto.password, 12);

    try {
      return await this.prisma.user.create({
        data: {
          fullName: dto.fullName,
          email: dto.email,
          phone: dto.phone,
          passwordHash,
        },
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          role: true,
          createdAt: true,
        },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email or phone number already exists');
      }

      throw error;
    }
  }

  async createSaccoAdmin(dto: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    saccoId: string;
  }) {
    const sacco = await this.prisma.sacco.findUnique({
      where: { id: dto.saccoId },
    });
    if (!sacco) {
      throw new NotFoundException('SACCO not found');
    }

    const passwordHash = await hash(dto.password, 12);
    try {
      return await this.prisma.user.create({
        data: {
          fullName: dto.fullName,
          email: dto.email,
          phone: dto.phone,
          passwordHash,
          role: 'SACCO_ADMIN',
          saccoId: dto.saccoId,
        },
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          role: true,
          saccoId: true,
          createdAt: true,
        },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Email or phone number already exists');
      }
      throw error;
    }
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
}
