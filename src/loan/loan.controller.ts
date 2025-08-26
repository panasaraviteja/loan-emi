import { Controller, Post, Body } from "@nestjs/common";
import { LoanService } from "./loan.service";
import { PartPaymentDto } from "./dto/part-payment.dto";

@Controller("loan")
export class LoanController {
  constructor(private readonly loanService: LoanService) {}

  @Post("part-payment")
  calculatePartPayment(@Body() dto: PartPaymentDto) {
    return this.loanService.calculatePartPayment(dto);
  }
}
