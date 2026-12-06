import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { SaccosService } from './saccos.service.js';
import { CreateSaccoDto } from './dto/create-sacco.dto.js';
import { UpdateSaccoDto } from './dto/update-sacco.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('saccos')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('SYSTEM_ADMIN')
export class SaccosController {
  constructor(private readonly saccosService: SaccosService) {}

  @Post()
  create(@Body() dto: CreateSaccoDto) {
    return this.saccosService.create(dto);
  }

  @Get()
  findAll() {
    return this.saccosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.saccosService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateSaccoDto,
  ) {
    return this.saccosService.update(id, dto);
  }
}
