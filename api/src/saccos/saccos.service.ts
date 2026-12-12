
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSaccoDto } from './dto/create-sacco.dto.js';
import { UpdateSaccoDto } from './dto/update-sacco.dto.js';

@Injectable()
export class SaccosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateSaccoDto) {
    try {
      return await this.prisma.sacco.create({
        data: {
          name: dto.name,
          registrationNumber: dto.registrationNumber,
          phone: dto.phone,
          email: dto.email,
          address: dto.address,
        },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'SACCO name, registration number, or email already exists',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.sacco.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  // Public directory: return only approved public-facing fields.
  async findPublic() {
    return this.prisma.sacco.findMany({
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        address: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const sacco = await this.prisma.sacco.findUnique({
      where: { id },
    });

    if (!sacco) {
      throw new NotFoundException('SACCO not found');
    }

    return sacco;
  }

  async update(id: string, dto: UpdateSaccoDto) {
    await this.findOne(id);

    try {
      return await this.prisma.sacco.update({
        where: { id },
        data: dto,
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'SACCO name, registration number, or email already exists',
        );
      }
      throw error;
    }
  }
}
