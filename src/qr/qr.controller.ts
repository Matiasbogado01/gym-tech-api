
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { QrService } from './qr.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { User } from '../common/decorator/user.decorator';

@Controller('qr')
export class QrController {
  constructor(private qrService: QrService) {}

 @Get()
create() {
  return this.qrService.createSession();
}

@Get('status/:token')
status(@Param('token') token: string) {
  return this.qrService.getStatus(token);
}

@UseGuards(JwtAuthGuard)
@Get('login/:token')
approve(
  @Param('token') token: string,
  @User() user: any
) {
  return this.qrService.approve(token, user.id);
}
}