import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { Request } from 'express';

@Controller('subscriptions')
@UseGuards(JwtAuthGuard)
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  create(
    @Req() req: Request,
    @Body() body: { membershipId: string },
  ) {
    const userId = (req.user as any).id;

    return this.subscriptionsService.createSubscription(
      userId,
      body.membershipId,
    );
  }
  
  @Get('me')
  getMySubscription(@Req() req: Request) {
    const userId = (req.user as any).id;
    return this.subscriptionsService.getLatestSubscription(userId);
  }
 
  @Get('access')
  checkAccess(@Req() req: Request) {
    const userId = (req.user as any).id;
    return this.subscriptionsService.checkUserAccess(userId);
  }
}