import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-loan',
  imports: [FormsModule, CommonModule],
  templateUrl: './loan.html',
  styleUrl: './loan.css'
})
export class Loan {

   principal:number  =0     
  annualRate:number=0
  tenure :number=0
  tenureType: 'months' | 'years' = 'months';

  emi: number | null = null;
  totalInterest: number | null = null;
  totalPayment: number | null = null;

  calculate() {
    const P = Number(this.principal);
    const rYear = Number(this.annualRate);

    if (!P || !rYear || !this.tenure) {
      this.emi = this.totalInterest = this.totalPayment = null;
      return;
    }

    const n = this.tenureType === 'years' ? this.tenure * 12 : this.tenure;
    const r = rYear / 12 / 100; // monthly interest rate

    if (r === 0) {
      // simple division when interest is 0%
      this.emi = P / n;
    } else {
      const pow = Math.pow(1 + r, n);
      this.emi = (P * r * pow) / (pow - 1);
    }

    this.totalPayment = this.emi * n;
    this.totalInterest = this.totalPayment - P;
  }


}
