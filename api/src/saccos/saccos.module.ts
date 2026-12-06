import { Module } from '@nestjs/common';
import { SaccosService } from './saccos.service.js';
import { SaccosController } from './saccos.controller.js';

@Module({
  providers: [SaccosService],
  controllers: [SaccosController],
  exports: [SaccosService],
})
export class SaccosModule {}
