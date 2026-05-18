import { Controller, Post, Get, Body, UseGuards, Req } from '@nestjs/common';
import { TrainingService } from '../training/training.servide';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { Request } from 'express';

@Controller('training')
@UseGuards(JwtAuthGuard)
export class TrainingController {
  constructor(private readonly trainingService: TrainingService) {}

  @Post('routine')
  createRoutine(@Req() req: Request, @Body() body: { name: string }) {
    const userId = (req.user as any).id;
    return this.trainingService.createRoutine(userId, body.name);
  }

  @Get('my-routines')
  getMyRoutines(@Req() req: Request) {
    const userId = (req.user as any).id;
    return this.trainingService.getUserRoutines(userId);
  }

  @Post('log')
  logWorkout(
    @Req() req: Request,
    @Body() body: { exercise: string; weight?: number; reps?: number },
  ) {
    const userId = (req.user as any).id;
    return this.trainingService.logWorkout(userId, body);
  }

  @Get('history')
  getHistory(@Req() req: Request) {
    const userId = (req.user as any).id;
    return this.trainingService.getWorkoutHistory(userId);
  }
}