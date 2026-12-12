import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateComplaintDto } from './dto/create-complaint.dto.js';
import {
  ComplaintStatus,
} from '../../generated/prisma/client.js';

@Injectable()
export class ComplaintsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateComplaintDto) {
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
    }

    if (dto.routeId) {
      const route = await this.prisma.route.findUnique({
        where: { id: dto.routeId },
      });

      if (!route) {
        throw new NotFoundException('Route not found');
      }
    }

    return this.prisma.complaint.create({
      data: {
        type: dto.type,
        description: dto.description,
        userId,
        saccoId: dto.saccoId,
        vehicleId: dto.vehicleId,
        routeId: dto.routeId,
      },
      include: {
        sacco: true,
        vehicle: true,
        route: true,
      },
    });
  }

  async findMyComplaints(userId: string) {
    return this.prisma.complaint.findMany({
      where: { userId },
      include: {
        sacco: true,
        vehicle: true,
        route: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findAll(userId: string, role: string) {
    let where = {};

    if (role === 'SACCO_ADMIN') {
      const admin = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { saccoId: true },
      });

      if (!admin?.saccoId) {
        throw new ForbiddenException(
          'SACCO administrator is not assigned to a SACCO',
        );
      }

      where = { saccoId: admin.saccoId };
    }

    return this.prisma.complaint.findMany({
      where,
      include: {
        user: {
          select: {
            fullName: true,
            email: true,
          },
        },
        sacco: true,
        vehicle: true,
        route: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: ComplaintStatus) {
    const complaint = await this.prisma.complaint.findUnique({
      where: { id },
    });

    if (!complaint) {
      throw new NotFoundException('Complaint not found');
    }

    return this.prisma.complaint.update({
      where: { id },
      data: { status },
    });
  }
}
