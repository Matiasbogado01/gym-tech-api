import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';

import { Request } from 'express';
import { BiometricsService } from './biometrics.service';
import { AuthGuard } from '@nestjs/passport';

interface RequestWithUser extends Request {
  user: {
    id: string;
  };
}

@Controller('biometrics')
@UseGuards(AuthGuard('jwt'))
export class BiometricsController {
  constructor(
    private readonly biometricsService: BiometricsService,
  ) {}

  @Post()
  create(@Req() req: RequestWithUser, @Body() body: any) {
    return this.biometricsService.create(req.user.id, body);
  }

  @Get('me')
  findMy(@Req() req: RequestWithUser) {
    return this.biometricsService.findByUser(req.user.id);
  }
}