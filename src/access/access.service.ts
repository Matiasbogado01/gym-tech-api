import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class AccessService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
  ) {}

  async validate(userId: string) {
    const subscription =
      await this.prisma.subscription.findFirst({
        where: {
          userId,
          status: 'ACTIVE',
        },
      });

    if (!subscription) {
      await this.audit.create({
        action: 'ACCESO DENEGADO',
        userId,
      });

      return {
        allowed: false,
        message: 'Sin membresía activa',
      };
    }

    await this.audit.create({
      action: 'ACCESO APROBADO',
      userId,
    });

    return {
      allowed: true,
    };
  }
}