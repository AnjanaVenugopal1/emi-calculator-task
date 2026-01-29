import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
FormsModule

@Component({
  imports: [FormsModule],
  selector: 'app-emi',
  templateUrl: './emi.html'
})
export class Emi{

  loanAmount: number = 0;
  interestRate: number = 0;
  tenure: number = 0;

  emi: number = 0;

  calculateEMI() {
    let P = this.loanAmount;              
    let R = this.interestRate / 12 / 100; 
    let N = this.tenure * 12;             

    let totalInterest = P * R * N;        
    let totalAmount = P + totalInterest;
    this.emi = Math.round(totalAmount / N); 

  }
}
