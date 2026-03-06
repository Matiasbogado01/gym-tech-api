import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  Req,
  UseGuards,

  
} from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';

@Controller('reservations')
@UseGuards(JwtAuthGuard)
export class ReservationsController {
  constructor(
    private readonly reservationsService: ReservationsService,
  ) {}

  // Crear reserva
  @Post(':classId')
  create(@Param('classId') classId: string, @Req() req) {
    return this.reservationsService.createReservation(
      req.user.id,
      classId,
    );
  }

  // Mis reservas
  @Get('me')
  getMyReservations(@Req() req) {
    return this.reservationsService.getMyReservations(req.user.id);
  }

  // Cancelar reserva
  @Delete(':id')
  cancel(@Param('id') id: string, @Req() req) {
    return this.reservationsService.cancelReservation(
      id,
      req.user,
    );
  }
}