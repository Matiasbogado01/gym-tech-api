import { Controller, Post, Get, Body, Req, UseGuards } from '@nestjs/common';
import { WorkoutsService } from './workouts.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';

@Controller('workouts')
@UseGuards(JwtAuthGuard)
export class WorkoutsController {
  constructor(private workoutsService: WorkoutsService) {}

  @Post()
  create(@Req() req: any, @Body() body: any) {
    return this.workoutsService.create(req.user.id, body);
  }

  @Get('me')
  findMy(@Req() req: any) {
    return this.workoutsService.findByUser(req.user.id);
  }
}