import { IsString, IsNumber, Min, MinLength } from 'class-validator';

export class CreateMembershipDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsNumber()
  @Min(0)
  price!: number;

  @IsNumber()
  @Min(1)
  durationDays!: number;

   
}
