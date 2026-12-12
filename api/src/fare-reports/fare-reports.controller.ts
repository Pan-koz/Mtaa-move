import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';

import { Request } from 'express';
import { FareReportsService } from './fare-reports.service.js';
import { CreateFareReportDto } from './dto/create-fare-report.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@Controller('fare-reports')
export class FareReportsController {
  constructor(
    private readonly fareReportsService: FareReportsService,
  ) {}

  @Get()
  findAll() {
    return this.fareReportsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateFareReportDto,
  ) {
    return this.fareReportsService.create(
      req.user.userId,
      dto,
    );
  }

  @Get('route/:routeId')
  findByRoute(
    @Param('routeId') routeId: string,
    @Query('originStageId') originStageId: string,
    @Query('destinationStageId') destinationStageId: string,
  ) {
    if (!originStageId || !destinationStageId) {
      throw new BadRequestException(
        'originStageId and destinationStageId are required',
      );
    }

    return this.fareReportsService.findByRoute(
      routeId,
      originStageId,
      destinationStageId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-reports')
  findMyReports(@Req() req: AuthenticatedRequest) {
    return this.fareReportsService.findMyReports(
      req.user.userId,
    );
  }
}
