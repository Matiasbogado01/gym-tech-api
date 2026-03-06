import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { AssignMembershipDto } from './dto/assign-membership.dto';

@Injectable()
export class MembershipsService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateMembershipDto) {
    return this.prisma.membership.create({ data });
  }

  findAll() {
    return this.prisma.membership.findMany();
  }

  async assignMembership(dto: AssignMembershipDto) {
   
    const membership = await this.prisma.membership.findUnique({
      where: { id: dto.membershipId },
    });

    if (!membership) {
      throw new NotFoundException('Membership not found');
    }

    const startDate = new Date();

    const endDate = new Date();
    endDate.setDate(startDate.getDate() + membership.durationDays);

    return this.prisma.subscription.create({
      data: {
        userId: dto.userId,
        membershipId: dto.membershipId,
        startDate,
        endDate,
        status: 'ACTIVE',
      },
    });
  }
}