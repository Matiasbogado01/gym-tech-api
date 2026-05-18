import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WorkoutsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.workoutLog.create({
      data: {
        userId,
        exercise: data.exercise,
        weight: data.weight,
        reps: data.reps,
      },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.workoutLog.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });
  }
}