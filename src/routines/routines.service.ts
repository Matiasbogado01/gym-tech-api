import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RoutinesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    // 🔍 Validar que el usuario exista
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Usuario no existe");
    }

    return this.prisma.routine.create({
      data: {
        name: data.name,
        userId,
        exercises: {
          create: data.exercises,
        },
      },
      include: {
        exercises: true,
      },
    });
  }

  async findAll() {
    return this.prisma.routine.findMany({
      include: { exercises: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.routine.findUnique({
      where: { id },
      include: { exercises: true },
    });
  }

  async findByUser(userId: string) {
    return this.prisma.routine.findMany({
      where: { userId },
      include: { exercises: true },
    });
  }
}