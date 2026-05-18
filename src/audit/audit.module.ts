import { Module } from '@nestjs/common';
import { AuditService } from './audit.service';
import { PrismaModule } from '../prisma/prisma.modules';

@Module({
  providers: [AuditService],
  exports: [AuditService],
  imports: [PrismaModule],
})
export class AuditModule {}