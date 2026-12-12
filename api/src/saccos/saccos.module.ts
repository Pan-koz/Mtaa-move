
import { Module } from '@nestjs/common';

import { SaccosService } from './saccos.service.js';
import { SaccosController } from './saccos.controller.js';
import { SaccosPublicController } from './saccos-public.controller.js';

@Module({
  providers: [SaccosService],
  controllers: [SaccosPublicController, SaccosController],
  exports: [SaccosService],
})
export class SaccosModule {}
