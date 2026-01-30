import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

  constructor(private route:Router){}
  isStatus:boolean = true

  btnClick(){
  this.route.navigateByUrl('/login')
}
  btnClickReg(){
  this.route.navigateByUrl('/register')
}


}

