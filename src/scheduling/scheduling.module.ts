import { Module } from '@nestjs/common';
import { SchedulingService } from './scheduling.service';
import { SchedulingController } from './scheduling.controller';
import { PrismaModule } from '../prisma/prisma.modules';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
@Module({
  providers: [SchedulingService],
  controllers: [SchedulingController],
  imports: [PrismaModule, SubscriptionsModule],

})
export class SchedulingModule {}
