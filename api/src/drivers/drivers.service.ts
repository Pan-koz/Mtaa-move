import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDriverDto } from './dto/create-driver.dto.js';
import { UpdateDriverDto } from './dto/update-driver.dto.js';

@Injectable()
export class DriversService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateDriverDto) {
    const sacco = await this.prisma.sacco.findUnique({
      where: { id: dto.saccoId },
    });

    if (!sacco) {
      throw new NotFoundException('SACCO not found');
    }

    if (dto.vehicleId) {
      const vehicle = await this.prisma.vehicle.findUnique({
        where: { id: dto.vehicleId },
      });

      if (!vehicle) {
        throw new NotFoundException('Vehicle not found');
      }

      if (vehicle.saccoId !== dto.saccoId) {
        throw new ConflictException(
          'Vehicle does not belong to this SACCO',
        );
      }
    }

    try {
      return await this.prisma.driver.create({
        data: dto,
        include: {
          sacco: true,
          vehicle: true,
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
          'License number or vehicle assignment already exists',
        );
      }

      throw error;
    }
  }

  async findAll() {
    return this.prisma.driver.findMany({
      include: {
        sacco: true,
        vehicle: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const driver = await this.prisma.driver.findUnique({
      where: { id },
      include: {
        sacco: true,
        vehicle: true,
      },
    });

    if (!driver) {
      throw new NotFoundException('Driver not found');
    }

    return driver;
  }

  async update(id: string, dto: UpdateDriverDto) {
    await this.findOne(id);

    if (dto.saccoId) {
      const sacco = await this.prisma.sacco.findUnique({
        where: { id: dto.saccoId },
      });

      if (!sacco) {
        throw new NotFoundException('SACCO not found');
      }
    }

    if (dto.vehicleId) {
      const vehicle = await this.prisma.vehicle.findUnique({
        where: { id: dto.vehicleId },
      });

      if (!vehicle) {
        throw new NotFoundException('Vehicle not found');
      }

      const targetSaccoId = dto.saccoId ?? (await this.findOne(id)).saccoId;

      if (vehicle.saccoId !== targetSaccoId) {
        throw new ConflictException(
          'Vehicle does not belong to this SACCO',
        );
      }
    }

    try {
      return await this.prisma.driver.update({
        where: { id },
        data: dto,
        include: {
          sacco: true,
          vehicle: true,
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
          'License number or vehicle assignment already exists',
        );
      }

      throw error;
    }
  }
}
