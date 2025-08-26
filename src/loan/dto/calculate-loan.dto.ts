import { IsNumber, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CalculateLoanDto {
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  loanAmount!: number;   // 👈 Added number casting

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  annualInterestRate!: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  tenureMonths!: number;
}
