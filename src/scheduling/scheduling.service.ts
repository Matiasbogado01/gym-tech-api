import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubscriptionsService } from '../subscriptions/subscriptions.service';


@Injectable()
export class SchedulingService {
  constructor(
    private prisma: PrismaService,
    private subscriptionsService: SubscriptionsService,
  ) {}

  async createClass(data: { title: string; date: Date; capacity: number }) {
    return this.prisma.class.create({ data });
  }

    async getAllClasses() {
    return this.prisma.class.findMany({
      include: {
        reservations: true,
      },
    });
  }

 async reserveClass(user: any, classId: string) {
  
  if (user.role === 'SOCIO') {
    await this.subscriptionsService.validateActiveSubscription(user.id);
  }
  
  const gymClass = await this.prisma.class.findUnique({
    where: { id: classId },
    include: { reservations: true },
  });

  if (!gymClass) {
    throw new NotFoundException('Class not found');
  }

  if (gymClass.reservations.length >= gymClass.capacity) {
    throw new ForbiddenException('Class is full');
  }

  return this.prisma.reservation.create({
    data: {
      userId: user.id,
      classId,
    },
  });
}
async getClasses() {
  const classes = await this.prisma.class.findMany({
    include: {
      reservations: true,
    },
    orderBy: {
      date: 'asc',
    },
  });

  return classes.map((gymClass) => ({
    id: gymClass.id,
    title: gymClass.title,
    date: gymClass.date,
    capacity: gymClass.capacity,
    reserved: gymClass.reservations.length,
    available: gymClass.capacity - gymClass.reservations.length,
  }));
}
async updateClass(
  id: string,
  data: { title?: string; date?: Date; capacity?: number },
) {
  const existing = await this.prisma.class.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new NotFoundException('Class not found');
  }

  return this.prisma.class.update({
    where: { id },
    data,
  });
}

async deleteClass(id: string) {
  const existing = await this.prisma.class.findUnique({
    where: { id },
  });

  if (!existing) {
    throw new NotFoundException('Class not found');
  }

  return this.prisma.class.delete({
    where: { id },
  });
}
}