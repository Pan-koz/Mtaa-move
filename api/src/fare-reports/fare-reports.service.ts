import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateFareReportDto } from './dto/create-fare-report.dto.js';

@Injectable()
export class FareReportsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateFareReportDto) {
    if (dto.originStageId === dto.destinationStageId) {
      throw new BadRequestException(
        'Origin and destination stages must be different',
      );
    }

    const route = await this.prisma.route.findUnique({
      where: { id: dto.routeId },
    });

    if (!route) {
      throw new NotFoundException('Route not found');
    }

    const stages = await this.prisma.stage.findMany({
      where: {
        id: {
          in: [dto.originStageId, dto.destinationStageId],
        },
        routeId: dto.routeId,
      },
    });

    if (stages.length !== 2) {
      throw new BadRequestException(
        'Both stages must belong to the selected route',
      );
    }

    const origin = stages.find(
      (stage) => stage.id === dto.originStageId,
    );

    const destination = stages.find(
      (stage) => stage.id === dto.destinationStageId,
    );

    if (!origin || !destination) {
      throw new BadRequestException('Invalid journey stages');
    }

    if (origin.sequence >= destination.sequence) {
      throw new BadRequestException(
        'Destination must come after origin on the route',
      );
    }

    return this.prisma.fareReport.create({
      data: {
        amount: dto.amount,
        routeId: dto.routeId,
        originStageId: dto.originStageId,
        destinationStageId: dto.destinationStageId,
        userId,
      },
      include: {
        route: true,
        originStage: true,
        destinationStage: true,
      },
    });
  }

  async findAll() {
    return this.prisma.fareReport.findMany({
      select: {
        id: true,
        amount: true,
        currency: true,
        routeId: true,
        originStageId: true,
        destinationStageId: true,
        reportedAt: true,
        createdAt: true,
        route: {
          select: {
            id: true,
            name: true,
            code: true,
            description: true,
          },
        },
        originStage: {
          select: {
            id: true,
            name: true,
            sequence: true,
            description: true,
            routeId: true,
          },
        },
        destinationStage: {
          select: {
            id: true,
            name: true,
            sequence: true,
            description: true,
            routeId: true,
          },
        },
      },
      orderBy: {
        reportedAt: 'desc',
      },
    });
  }

  async findByRoute(
    routeId: string,
    originStageId: string,
    destinationStageId: string,
  ) {
    return this.prisma.fareReport.findMany({
      where: {
        routeId,
        originStageId,
        destinationStageId,
      },
      include: {
        user: {
          select: {
            fullName: true,
          },
        },
      },
      orderBy: {
        reportedAt: 'desc',
      },
    });
  }

  async findMyReports(userId: string) {
    return this.prisma.fareReport.findMany({
      where: { userId },
      include: {
        route: true,
        originStage: true,
        destinationStage: true,
      },
      orderBy: {
        reportedAt: 'desc',
      },
    });
  }
}
