import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { SaccosModule } from './saccos/saccos.module.js';
import { RoutesModule } from './routes/routes.module.js';
import { FareReportsModule } from './fare-reports/fare-reports.module.js';
import { ComplaintsModule } from './complaints/complaints.module.js';
import { VehiclesModule } from './vehicles/vehicles.module.js';
import { DriversModule } from './drivers/drivers.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    UsersModule,
    AuthModule,
    SaccosModule,
    RoutesModule,
    FareReportsModule,
    ComplaintsModule,
    VehiclesModule,
    DriversModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
