import { Module } from '@nestjs/common';
import { ComplaintsService } from './complaints.service.js';
import { ComplaintsController } from './complaints.controller.js';

@Module({
  providers: [ComplaintsService],
  controllers: [ComplaintsController]
})
export class ComplaintsModule {}
