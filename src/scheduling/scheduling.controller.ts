import { Controller, Post, Get, Body, UseGuards, Patch, Delete, Param } from '@nestjs/common';
import { SchedulingService } from './scheduling.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';

@Controller('scheduling')
@UseGuards(JwtAuthGuard)
export class SchedulingController {
  constructor(private readonly schedulingService: SchedulingService) {}

  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Post('class')
  createClass(@Body() body: { title: string; date: Date; capacity: number }) {
    return this.schedulingService.createClass(body);
  }

  @Get('classes')
  getClasses() {
    return this.schedulingService.getAllClasses();
  }
    @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Patch('class/:id')
  updateClass(
    @Param('id') id: string,
    @Body() body: { title?: string; date?: Date; capacity?: number },
  ) {
    return this.schedulingService.updateClass(id, body);
  }

  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Delete('class/:id')
  deleteClass(@Param('id') id: string) {
    return this.schedulingService.deleteClass(id);
  }
}