import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PlansService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.membership.create({ data });
  }

  findAll() {
    return this.prisma.membership.findMany();
  }
}
