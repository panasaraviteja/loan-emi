// utils/emi-calculator.util.ts

/**
 * Represents one entry of the loan amortization schedule
 */
export interface ScheduleItem {
  month: number;
  emi: number;
  interest: number;
  principal: number;
  balance: number;
}

/**
 * Calculate the EMI based on loan details
 * @param principal Loan amount
 * @param annualRate Annual interest rate in %
 * @param months Loan tenure in months
 * @returns EMI amount
 */
export function calculateEMI(principal: number, annualRate: number, months: number): number {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;

  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1)
  );
}

/**
 * Generate amortization schedule
 * @param principal Loan amount
 * @param annualRate Annual interest rate in %
 * @param months Loan tenure in months
 * @param fixedEMI Optional custom EMI (used in Reduce EMI mode)
 */
export function generateSchedule(
  principal: number,
  annualRate: number,
  months: number,
  fixedEMI?: number
): { schedule: ScheduleItem[] } {
  const monthlyRate = annualRate / 12 / 100;
  const emi = fixedEMI ?? calculateEMI(principal, annualRate, months);

  const schedule: ScheduleItem[] = [];
  let balance = principal;

  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate;
    let principalPayment = emi - interest;

    if (principalPayment > balance) {
      principalPayment = balance;
    }

    balance -= principalPayment;

    schedule.push({
      month: i,
      emi: Math.round(interest + principalPayment),
      interest: Math.round(interest),
      principal: Math.round(principalPayment),
      balance: Math.max(0, Math.round(balance)),
    });

    if (balance <= 0) break;
  }

  return { schedule };
}
