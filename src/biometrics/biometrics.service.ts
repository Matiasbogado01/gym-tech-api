import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClient } from '@prisma/client';
@Injectable()
export class BiometricsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.biometricLog.create({
      data: {
        userId,
        weight: data.weight,
        bodyFat: data.bodyFat,
        muscle: data.muscle,
        bmi: data.bmi,
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.biometricLog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}