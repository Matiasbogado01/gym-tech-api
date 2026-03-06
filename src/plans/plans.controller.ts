import { Controller, Get, Post, Body } from '@nestjs/common';
import { PlansService } from './plans.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';

@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Post()
  create(@Body() body: any) {
    return this.plansService.create(body);
  }

  @Get()
  findAll() {
    return this.plansService.findAll();
  }
}
