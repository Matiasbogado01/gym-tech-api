import { Module } from '@nestjs/common';
import { AccessController } from './access.controller';
import { AccessService } from './access.service';

import { PrismaModule } from '../prisma/prisma.modules';
import { AuditModule } from '../audit/audit.module';

@Module({
 imports:[
   PrismaModule,
   AuditModule
 ],
 controllers:[AccessController],
 providers:[AccessService],
})
export class AccessModule {}