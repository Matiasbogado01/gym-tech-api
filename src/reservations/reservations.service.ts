import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReservationsService {
  constructor(private prisma: PrismaService) {}
async getByUser(userId: number) {
  return this.prisma.reservation.findMany({
    where: {
      userId: String(userId),
    },
  });
}

async create(userId: number, classId: number) {
  return this.prisma.reservation.create({
    data: {
      userId: String(userId),
      classId: String(classId),
    },
  });
}

async cancel(reservationId: number, userId: number) {
  return this.prisma.reservation.deleteMany({
    where: {
      id: String(reservationId),
      userId: String(userId),
    },
  });
}
}