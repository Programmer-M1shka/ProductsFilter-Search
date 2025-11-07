import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { BasketOpenerService } from '../basket-opener.service';

@Component({
  selector: 'app-basket',
  templateUrl: './basket.component.html',
  styleUrl: './basket.component.css'
})
export class BasketComponent implements OnInit{
  ngOnInit(): void {
    this.getBasketInfo()
  }
  constructor(public api:ApiService, public opener: BasketOpenerService){}

  public basketItems!:any;
  public basketLength:any;

  getBasketInfo(){
    this.api.getBasketItems().subscribe(
      (data:any) => {
        this.basketItems = data,
        this.basketLength = data.length
      })
  }
  deleteBtn(id:number){
    this.api.deleteFromBasket(id).subscribe(
      data => this.getBasketInfo());
  }
}
