// src/loan/interfaces/part-payment-result.interface.ts
import { EmiSchedule } from './emi-schedule.interface';

export interface PartPaymentResult {
  newEMI: number;             // Recalculated EMI after part payment
  newTenureMonths: number;    // New loan tenure after part payment
  totalInterestSaved: number; // Interest saved due to part payment
  schedule: EmiSchedule[];    // Updated schedule
}
