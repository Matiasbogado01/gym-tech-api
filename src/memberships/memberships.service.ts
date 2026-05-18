import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { AssignMembershipDto } from './dto/assign-membership.dto';

@Injectable()
export class MembershipsService {
  constructor(
    private prisma: PrismaService,
  ) {}

  async create(dto: CreateMembershipDto) {
    const endDate = new Date();

    endDate.setDate(
      endDate.getDate() + dto.durationDays
    );

    return this.prisma.membership.create({
      data: {
        name: dto.name,
        price: dto.price,
        durationDays: dto.durationDays,
        userId: dto.userId,
        endDate,
      },
    });
  }

  async assignMembership(
    dto: AssignMembershipDto
  ) {
    const membership =
      await this.prisma.membership.findUnique({
        where: {
          id: dto.membershipId,
        },
      });

    if (!membership)
      throw new Error(
        'Membresía no encontrada'
      );

    const endDate = new Date();

    endDate.setDate(
      endDate.getDate() +
        membership.durationDays
    );

    return this.prisma.subscription.create({
      data: {
        userId: dto.userId,
        membershipId: dto.membershipId,
        startDate: new Date(),
        endDate,
      },
    });
  }

  findAll() {
    return this.prisma.membership.findMany({
      include: {
        subscriptions: true,
      },
    });
  }
}