import {
  Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { DriversService } from './drivers.service.js';
import { CreateDriverDto } from './dto/create-driver.dto.js';
import { UpdateDriverDto } from './dto/update-driver.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

interface AuthenticatedRequest extends Request {
  user: { userId: string; email: string; role: string };
}

@Controller('drivers')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('SYSTEM_ADMIN', 'SACCO_ADMIN')
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  @Post()
  create(@Req() req: AuthenticatedRequest, @Body() dto: CreateDriverDto) {
    return this.driversService.create(dto, req.user);
  }

  @Get()
  findAll(
    @Req() req: AuthenticatedRequest,
    @Query('saccoId') saccoId?: string,
  ) {
    return this.driversService.findAll(req.user, saccoId);
  }

  @Get(':id')
  findOne(@Req() req: AuthenticatedRequest, @Param('id') id: string) {
    return this.driversService.findOne(id, req.user);
  }

  @Patch(':id')
  update(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() dto: UpdateDriverDto,
  ) {
    return this.driversService.update(id, dto, req.user);
  }
}
