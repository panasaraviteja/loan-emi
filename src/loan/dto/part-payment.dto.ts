import { IsNumber, IsString } from "class-validator";

export class PartPaymentDto {
  @IsNumber()
  loanAmount!: number;

  @IsNumber()
  annualRate!: number;

  @IsNumber()
  originalMonths!: number;

  @IsNumber()
  partPaymentMonth!: number;

  @IsNumber()
  partPaymentAmount!: number;

  @IsString()
  mode!: string; // "emi" or "tenure"
}
