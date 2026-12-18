
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateRouteDto } from './dto/create-route.dto.js';
import { UpdateRouteDto } from './dto/update-route.dto.js';
import { CreateStageDto } from './dto/create-stage.dto.js';

@Injectable()
export class RoutesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateRouteDto) {
    try {
      return await this.prisma.route.create({
        data: dto,
        include: { stages: true },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Route code already exists');
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.route.findMany({
      include: {
        stages: { orderBy: { sequence: 'asc' } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const route = await this.prisma.route.findUnique({
      where: { id },
      include: {
        stages: { orderBy: { sequence: 'asc' } },
      },
    });

    if (!route) {
      throw new NotFoundException('Route not found');
    }

    return route;
  }

  async update(id: string, dto: UpdateRouteDto) {
    await this.findOne(id);

    try {
      return await this.prisma.route.update({
        where: { id },
        data: dto,
        include: { stages: true },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Route code already exists');
      }
      throw error;
    }
  }

  async createStage(routeId: string, dto: CreateStageDto) {
    await this.findOne(routeId);

    try {
      return await this.prisma.stage.create({
        data: {
          name: dto.name,
          sequence: dto.sequence,
          description: dto.description,
          routeId,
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
          'Stage name or sequence already exists on this route',
        );
      }
      throw error;
    }
  }
}

