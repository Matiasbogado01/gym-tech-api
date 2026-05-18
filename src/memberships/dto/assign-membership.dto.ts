import { IsString } from 'class-validator';

export class AssignMembershipDto {
  @IsString()
  userId!: string;

  @IsString()
  membershipId!: string;
}