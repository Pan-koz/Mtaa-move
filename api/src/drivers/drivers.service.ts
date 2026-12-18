
import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDriverDto } from './dto/create-driver.dto.js';
import { UpdateDriverDto } from './dto/update-driver.dto.js';

interface Actor {
  userId: string;
  role: string;
}

@Injectable()
export class DriversService {
  constructor(private readonly prisma: PrismaService) {}

  private async saccoScope(actor: Actor, requestedSaccoId?: string) {
    if (actor.role === 'SYSTEM_ADMIN') return requestedSaccoId;

    const user = await this.prisma.user.findUnique({
      where: { id: actor.userId },
      select: { saccoId: true },
    });

    if (actor.role !== 'SACCO_ADMIN' || !user?.saccoId) {
      throw new ForbiddenException(
        'Your account is not assigned to a SACCO',
      );
    }

    if (requestedSaccoId && requestedSaccoId !== user.saccoId) {
      throw new ForbiddenException('You cannot access another SACCO');
    }

    return user.saccoId;
  }

  async create(dto: CreateDriverDto, actor: Actor) {
    const scope = await this.saccoScope(actor);

    if (scope && dto.saccoId !== scope) {
      throw new ForbiddenException(
        'You can only add drivers to your SACCO',
      );
    }

    const saccoId = scope ?? dto.saccoId;

    const sacco = await this.prisma.sacco.findUnique({
      where: { id: saccoId },
    });

    if (!sacco) throw new NotFoundException('SACCO not found');

    if (dto.vehicleId) {
      const vehicle = await this.prisma.vehicle.findUnique({
        where: { id: dto.vehicleId },
      });

      if (!vehicle) throw new NotFoundException('Vehicle not found');

      if (vehicle.saccoId !== saccoId) {
        throw new ConflictException(
          'Vehicle does not belong to this SACCO',
        );
      }
    }

    try {
      return await this.prisma.driver.create({
        data: {
          fullName: dto.fullName,
          phone: dto.phone,
          licenseNumber: dto.licenseNumber,
          saccoId,
          vehicleId: dto.vehicleId,
        },
        include: { sacco: true, vehicle: true },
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

  async findAll(actor: Actor, requestedSaccoId?: string) {
    const saccoId = await this.saccoScope(actor, requestedSaccoId);

    return this.prisma.driver.findMany({
      ...(saccoId ? { where: { saccoId } } : {}),
      include: { sacco: true, vehicle: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, actor: Actor) {
    const saccoId = await this.saccoScope(actor);

    const driver = await this.prisma.driver.findFirst({
      where: { id, ...(saccoId ? { saccoId } : {}) },
      include: { sacco: true, vehicle: true },
    });

    if (!driver) throw new NotFoundException('Driver not found');

    return driver;
  }

  async update(id: string, dto: UpdateDriverDto, actor: Actor) {
    const current = await this.findOne(id, actor);
    const scope = await this.saccoScope(actor);

    if (scope && dto.saccoId && dto.saccoId !== scope) {
      throw new ForbiddenException(
        'You cannot transfer a driver to another SACCO',
      );
    }

    const saccoId = scope ?? dto.saccoId ?? current.saccoId;

    const sacco = await this.prisma.sacco.findUnique({
      where: { id: saccoId },
    });

    if (!sacco) throw new NotFoundException('SACCO not found');

    const finalVehicleId =
      dto.vehicleId === undefined ? current.vehicleId : dto.vehicleId;

    if (finalVehicleId) {
      const vehicle = await this.prisma.vehicle.findUnique({
        where: { id: finalVehicleId },
      });

      if (!vehicle) throw new NotFoundException('Vehicle not found');

      if (vehicle.saccoId !== saccoId) {
        throw new ConflictException(
          'Vehicle does not belong to this SACCO',
        );
      }
    }

    try {
      return await this.prisma.driver.update({
        where: { id },
        data: {
          fullName: dto.fullName,
          phone: dto.phone,
          licenseNumber: dto.licenseNumber,
          saccoId,
          vehicleId: dto.vehicleId,
        },
        include: { sacco: true, vehicle: true },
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
