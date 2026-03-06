import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

async createSubscription(userId: string, membershipId: string) {
    
    
    
    const membership = await this.prisma.membership.findUnique({
      where: { id: membershipId },
    });

    if (!membership) {
      throw new Error('Membership not found');
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + membership.durationDays);

    return this.prisma.subscription.create({
      data: {
        userId,
        membershipId,
        startDate,
        endDate,
        status: 'ACTIVE',
      },
    });
  }

  async checkUserAccess(userId: string) {
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { startDate: 'desc' },
    });

    if (!subscription) {
      return { allowed: false, reason: 'No subscription' };
    }

    if (new Date() > subscription.endDate) {
      await this.prisma.subscription.update({
        where: { id: subscription.id },
        data: { status: 'EXPIRED' },
      });

      return { allowed: false, reason: 'Expired' };
    }

    if (subscription.status !== 'ACTIVE') {
      return { allowed: false, reason: subscription.status };
    }

    return { allowed: true };
  }

  async getLatestSubscription(userId: string) {
  const subscription = await this.prisma.subscription.findFirst({
    where: { userId },
    orderBy: { startDate: 'desc' },
    include: {
      membership: true,
    },
  });

  if (!subscription) {
    return { message: 'No active subscription' };
  }

  return subscription;
}

async validateActiveSubscription(userId: string) {
  const subscription = await this.prisma.subscription.findFirst({
    where: { userId },
    orderBy: { startDate: 'desc' },
  });

  if (!subscription) {
    throw new Error('No active subscription');
  }

  if (new Date() > subscription.endDate) {
    await this.prisma.subscription.update({
      where: { id: subscription.id },
      data: { status: 'EXPIRED' },
    });

    throw new Error('Subscription expired');
  }

  if (subscription.status !== 'ACTIVE') {
    throw new Error(`Subscription ${subscription.status}`);
  }

  return subscription;
}
}
