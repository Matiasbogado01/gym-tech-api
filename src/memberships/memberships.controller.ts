import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { MembershipsService } from './memberships.service';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { AssignMembershipDto } from './dto/assign-membership.dto';
@Controller('memberships')
export class MembershipsController {
  constructor(private readonly membershipsService: MembershipsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post()
  create(@Body() dto: CreateMembershipDto) {
    return this.membershipsService.create(dto);
  }
@Post('assign')
assign(@Body() dto: AssignMembershipDto) {
  return this.membershipsService.assignMembership(dto);
}
  @Get()
  findAll() {
    return this.membershipsService.findAll();
  }
}
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwZjJhNzJmNi1lYWRmLTQyMjMtOWZkMy04YTIwZDk5NTQ4NTIiLCJlbWFpbCI6ImNhcmxvc0BtYWlsLmNvbSIsInJvbGUiOiJTT0NJTyIsImlhdCI6MTc3MTYyODM1OSwiZXhwIjoxNzcxNjU3MTU5fQ.nKAcNT-tedLjfgKvvzV2R5Wb-q1Wo7KSDpOXfah2dsE",