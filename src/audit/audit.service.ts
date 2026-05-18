import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(
    private prisma: PrismaService
  ) {}

  async create(data: {
    action: string;
    userId?: string;
  }) {
    return this.prisma.auditLog.create({
      data,
    });
  }
}