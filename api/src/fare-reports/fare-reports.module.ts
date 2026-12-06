import { Module } from '@nestjs/common';
import { FareReportsService } from './fare-reports.service.js';
import { FareReportsController } from './fare-reports.controller.js';

@Module({
  providers: [FareReportsService],
  controllers: [FareReportsController]
})
export class FareReportsModule {}
