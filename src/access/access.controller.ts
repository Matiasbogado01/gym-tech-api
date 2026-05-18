import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import { AccessService } from './access.service';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';

import { User } from '../common/decorator/user.decorator';

@Controller('access')
export class AccessController {
  constructor(
    private accessService: AccessService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('validate')
  validate(
    @User() user: any,
  ) {
    return this.accessService.validate(
      user.id,
    );
  }
}