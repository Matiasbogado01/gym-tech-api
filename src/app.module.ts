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

@Module({
  imports: [AuthModule, SubscriptionsModule, PlansModule, MembershipsModule,PrismaModule,ConfigModule.forRoot({ isGlobal: true }), SchedulingModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
