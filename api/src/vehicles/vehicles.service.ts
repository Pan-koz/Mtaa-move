
import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVehicleDto } from './dto/create-vehicle.dto.js';
import { UpdateVehicleDto } from './dto/update-vehicle.dto.js';

interface Actor {
  userId: string;
  role: string;
}

@Injectable()
export class VehiclesService {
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

  private async validateRouteForSacco(routeId: string, saccoId: string) {
    const membership = await this.prisma.saccoRoute.findUnique({
      where: { saccoId_routeId: { saccoId, routeId } },
    });

    if (!membership) {
      throw new ForbiddenException(
        'This route is not assigned to the selected SACCO',
      );
    }
  }

  async create(dto: CreateVehicleDto, actor: Actor) {
    const scope = await this.saccoScope(actor);

    if (scope && dto.saccoId !== scope) {
      throw new ForbiddenException(
        'You can only add vehicles to your SACCO',
      );
    }

    const saccoId = scope ?? dto.saccoId;

    const sacco = await this.prisma.sacco.findUnique({
      where: { id: saccoId },
    });

    if (!sacco) throw new NotFoundException('SACCO not found');

    if (dto.routeId) {
      const route = await this.prisma.route.findUnique({
        where: { id: dto.routeId },
      });

      if (!route) throw new NotFoundException('Route not found');

      await this.validateRouteForSacco(dto.routeId, saccoId);
    }

    try {
      return await this.prisma.vehicle.create({
        data: {
          plateNumber: dto.plateNumber,
          capacity: dto.capacity,
          status: dto.status,
          saccoId,
          routeId: dto.routeId,
        },
        include: { sacco: true, route: true, driver: true },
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

  async findAll(actor: Actor, requestedSaccoId?: string) {
    const saccoId = await this.saccoScope(actor, requestedSaccoId);

    return this.prisma.vehicle.findMany({
      ...(saccoId ? { where: { saccoId } } : {}),
      include: { sacco: true, route: true, driver: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, actor: Actor) {
    const saccoId = await this.saccoScope(actor);

    const vehicle = await this.prisma.vehicle.findFirst({
      where: { id, ...(saccoId ? { saccoId } : {}) },
      include: { sacco: true, route: true, driver: true },
    });

    if (!vehicle) throw new NotFoundException('Vehicle not found');

    return vehicle;
  }

  async update(id: string, dto: UpdateVehicleDto, actor: Actor) {
    const current = await this.findOne(id, actor);
    const scope = await this.saccoScope(actor);

    if (scope && dto.saccoId && dto.saccoId !== scope) {
      throw new ForbiddenException(
        'You cannot transfer a vehicle to another SACCO',
      );
    }

    const saccoId = scope ?? dto.saccoId ?? current.saccoId;

    const finalRouteId =
      dto.routeId === undefined ? current.routeId : dto.routeId;

    if (finalRouteId) {
      const route = await this.prisma.route.findUnique({
        where: { id: finalRouteId },
      });

      if (!route) throw new NotFoundException('Route not found');

      await this.validateRouteForSacco(finalRouteId, saccoId);
    }

    const sacco = await this.prisma.sacco.findUnique({
      where: { id: saccoId },
    });

    if (!sacco) throw new NotFoundException('SACCO not found');

    try {
      return await this.prisma.vehicle.update({
        where: { id },
        data: {
          plateNumber: dto.plateNumber,
          capacity: dto.capacity,
          status: dto.status,
          saccoId,
          routeId: dto.routeId,
        },
        include: { sacco: true, route: true, driver: true },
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
