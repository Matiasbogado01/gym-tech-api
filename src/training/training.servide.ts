import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TrainingService {
  constructor(private prisma: PrismaService) {}

  async createRoutine(userId: string, name: string) {
    return this.prisma.routine.create({
      data: {
        name,
        userId,
      },
    });
  }

  async getUserRoutines(userId: string) {
    return this.prisma.routine.findMany({
      where: { userId },
      include: { exercises: true },
    });
  }

  async logWorkout(userId: string, data: any) {
    return this.prisma.workoutLog.create({
      data: {
        userId,
        ...data,
      },
    });
  }

  async getWorkoutHistory(userId: string) {
    return this.prisma.workoutLog.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    });
  }
}