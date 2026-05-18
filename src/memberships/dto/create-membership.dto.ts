import { IsNumber, IsString } from 'class-validator';

export class CreateMembershipDto {
  @IsString()
  name!: string;

  @IsNumber()
  price!: number;

  @IsNumber()
  durationDays!: number;

  @IsString()
  userId!: string;
}