import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { RoutinesService } from './routines.service';
// import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('routines')
export class RoutinesController {
  constructor(private readonly routinesService: RoutinesService) {}

  @Post()
  create(@Req() req: Request, @Body() body: any) {
    const userId = "76eeb43b-c155-4708-8e8d-0502e4e6e5e3"; // fallback
    return this.routinesService.create(userId, body);
  }

  @Get('me')
  findMy(@Req() req: Request) {
    const userId = (req as any).user?.id || "test-user";
    return this.routinesService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.routinesService.findOne(id);
  }
}