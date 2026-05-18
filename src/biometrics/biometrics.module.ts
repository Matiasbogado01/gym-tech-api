import { Module } from '@nestjs/common';
import { BiometricsController } from './biometrics.controller';
import { BiometricsService } from './biometrics.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [BiometricsController],
  providers: [BiometricsService, PrismaService],
})
export class BiometricsModule {}