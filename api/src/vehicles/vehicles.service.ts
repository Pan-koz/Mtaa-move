import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVehicleDto } from './dto/create-vehicle.dto.js';
import { UpdateVehicleDto } from './dto/update-vehicle.dto.js';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateVehicleDto) {
    const sacco = await this.prisma.sacco.findUnique({
      where: { id: dto.saccoId },
    });

    if (!sacco) {
      throw new NotFoundException('SACCO not found');
    }

    if (dto.routeId) {
      const route = await this.prisma.route.findUnique({
        where: { id: dto.routeId },
      });

      if (!route) {
        throw new NotFoundException('Route not found');
      }
    }

    try {
      return await this.prisma.vehicle.create({
        data: dto,
        include: {
          sacco: true,
          route: true,
          driver: true,
        },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Vehicle plate number already exists');
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.vehicle.findMany({
      include: {
        sacco: true,
        route: true,
        driver: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
      include: {
        sacco: true,
        route: true,
        driver: true,
      },
    });

    if (!vehicle) {
      throw new NotFoundException('Vehicle not found');
    }

    return vehicle;
  }

  async update(id: string, dto: UpdateVehicleDto) {
    await this.findOne(id);

    if (dto.saccoId) {
      const sacco = await this.prisma.sacco.findUnique({
        where: { id: dto.saccoId },
      });

      if (!sacco) {
        throw new NotFoundException('SACCO not found');
      }
    }

    if (dto.routeId) {
      const route = await this.prisma.route.findUnique({
        where: { id: dto.routeId },
      });

      if (!route) {
        throw new NotFoundException('Route not found');
      }
    }

    try {
      return await this.prisma.vehicle.update({
        where: { id },
        data: dto,
        include: {
          sacco: true,
          route: true,
          driver: true,
        },
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Vehicle plate number already exists');
      }
      throw error;
    }
  }
}
