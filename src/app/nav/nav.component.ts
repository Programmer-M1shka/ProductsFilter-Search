import { Component, OnInit } from '@angular/core';
import { BasketOpenerService } from '../basket-opener.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent implements OnInit{
  ngOnInit(): void {
    this.getBasketLength()
  }
  constructor(public basket:BasketOpenerService){}
  basketLength!:number;
  getBasketLength(){
    this.basket.subject.subscribe(data => this.basketLength = data)
  }
}
