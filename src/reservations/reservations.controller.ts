import {
  Controller,
  Get,
  Post,
  Delete,
  Req,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: {
    id: number;
  };
}

@Controller('reservations')
export class ReservationsController {
  constructor(private service: ReservationsService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMy(@Req() req: RequestWithUser) {
    return this.service.getByUser(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Req() req: RequestWithUser,
    @Body() body: { classId: number },
  ) {
    return this.service.create(req.user.id, body.classId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  cancel(@Req() req: RequestWithUser, @Param('id') id: string) {
    return this.service.cancel(Number(id), req.user.id);
  }
}