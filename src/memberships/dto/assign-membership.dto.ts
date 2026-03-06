import { IsUUID } from 'class-validator';

export class AssignMembershipDto {
  @IsUUID()
  userId!: string;

  @IsUUID()
  membershipId!: string;
}