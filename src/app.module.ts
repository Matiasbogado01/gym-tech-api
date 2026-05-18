import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { PlansModule } from './plans/plans.module';
import { MembershipsModule } from './memberships/memberships.module';
import { PrismaModule } from './prisma/prisma.modules';
import { ConfigModule } from '@nestjs/config';
import { SchedulingModule } from './scheduling/scheduling.module';
import { TrainingModule } from './training/training.module';
import { AuditModule } from './audit/audit.module';
import { ReservationsModule } from './reservations/reservations.module';
import { RoutinesModule } from './routines/routines.module';
import { BiometricsModule } from './biometrics/biometrics.module';
import { WorkoutsModule } from './workouts/workouts.module';
import { PaymentsModule } from './payments/payments.module';
import { QrModule } from './qr/qr.module';
import { AccessModule } from './access/access.module';
@Module({
  imports: [AuthModule, SubscriptionsModule, PlansModule, MembershipsModule,PrismaModule,TrainingModule,ReservationsModule,AuditModule,RoutinesModule,BiometricsModule,WorkoutsModule,PaymentsModule,QrModule,ConfigModule.forRoot({ isGlobal: true }), SchedulingModule, PaymentsModule, QrModule, AccessModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
