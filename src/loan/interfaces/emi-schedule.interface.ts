// src/loan/dto/emi-schedule.dto.ts
import { IsNumber } from 'class-validator';

export class EmiSchedule {
  @IsNumber()
  month!: number;

  @IsNumber()
  emi!: number;

  @IsNumber()
  interest!: number;

  @IsNumber()
  principal!: number;

  @IsNumber()
  balance!: number;
}
