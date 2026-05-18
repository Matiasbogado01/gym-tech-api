import { Module } from '@nestjs/common';
import { TrainingController } from './training.controller';
import { TrainingService } from '../training/training.servide';
import { PrismaModule } from '../prisma/prisma.modules';

@Module({
  controllers: [TrainingController],
  providers: [TrainingService],
  imports: [PrismaModule],
})
export class TrainingModule {}