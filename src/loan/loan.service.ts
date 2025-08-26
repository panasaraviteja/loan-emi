import { Injectable } from "@nestjs/common";
import { PartPaymentDto } from "./dto/part-payment.dto";

@Injectable()
export class LoanService {
  calculatePartPayment(dto: PartPaymentDto) {
    const { loanAmount, annualRate, originalMonths, partPaymentMonth, partPaymentAmount, mode } = dto;

    const monthlyRate = annualRate / 12 / 100;
    const emi =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, originalMonths)) /
      (Math.pow(1 + monthlyRate, originalMonths) - 1);

    let balance = loanAmount;
    const schedule: any[] = [];

    // Step 1: Generate schedule up to part payment month
    for (let month = 1; month <= originalMonths; month++) {
      let interest = balance * monthlyRate;
      let principal = emi - interest;

      // If balance is less than EMI (last month), adjust
      if (balance < emi) {
        principal = balance;
        interest = 0;
      }

      balance -= principal;

      schedule.push({
        month,
        emi: Math.round(emi),
        interest: Math.round(interest),
        principal: Math.round(principal),
        balance: Math.round(balance > 0 ? balance : 0),
      });

      // Step 2: Apply part payment
      if (month === partPaymentMonth) {
        balance -= partPaymentAmount;
        if (balance < 0) balance = 0;

        if (balance === 0) break; // Loan cleared

        if (mode === "tenure") {
          // Recalculate remaining months with same EMI
          const remainingMonths = Math.ceil(
            Math.log(emi / (emi - balance * monthlyRate)) / Math.log(1 + monthlyRate)
          );

          for (let i = 1; i <= remainingMonths; i++) {
            const interest2 = balance * monthlyRate;
            const principal2 = emi - interest2;
            balance -= principal2;

            schedule.push({
              month: month + i,
              emi: Math.round(emi),
              interest: Math.round(interest2),
              principal: Math.round(principal2),
              balance: Math.round(balance > 0 ? balance : 0),
            });

            if (balance <= 0) break;
          }
        } else if (mode === "emi") {
          // Recalculate EMI with same remaining tenure
          const remainingMonths = originalMonths - month;
          const newEmi =
            (balance * monthlyRate * Math.pow(1 + monthlyRate, remainingMonths)) /
            (Math.pow(1 + monthlyRate, remainingMonths) - 1);

          for (let i = 1; i <= remainingMonths; i++) {
            const interest2 = balance * monthlyRate;
            const principal2 = newEmi - interest2;
            balance -= principal2;

            schedule.push({
              month: month + i,
              emi: Math.round(newEmi),
              interest: Math.round(interest2),
              principal: Math.round(principal2),
              balance: Math.round(balance > 0 ? balance : 0),
            });

            if (balance <= 0) break;
          }
        }

        break; // Stop main loop after recalculation
      }
    }

    return {
      schedule,
      partPaymentMonth,
      partPaymentAmount,
      annualRate,
      originalMonths,
      mode,
    };
  }
}
