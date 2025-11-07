import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { BasketOpenerService } from '../basket-opener.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit{
  constructor(public api:ApiService, public basket: BasketOpenerService){}

  ngOnInit(): void {
    this.getCategories()
    this.getProductsData()
    this.basketInfo()
  }
  
  categories:any;
  products:any;
  products1:any;
  activeIndex:any;
  filteredProducts:any;
  search:any;
  msg: any = ''
  basketLength: any;

  // SEARCHIS FUNKCIA
  searchData(data:any){
    this.search = data
    const searchTerm = this.search.name;
    let filteredProducts: any[] = []

    this.products1.forEach((product: any) => {
        const nameMatches: any = product.name.toLowerCase().includes(searchTerm)
        const priceMatches = parseFloat(this.search.price) === product.price;
        
        // tu orive input chaiwera mashin agidzreba orives shedarebis logika // else tu erterti daemtxva marto magas gamoitans
        if (searchTerm && this.search.price) {
          if (nameMatches && priceMatches) {
              filteredProducts.push(product);
          }
        } else if (nameMatches || priceMatches){
              filteredProducts.push(product);
        }
        this.products = filteredProducts
    })
  }

  // Modis kategoria <li>
  getCategories(){
    this.api.getCategories().subscribe(data => this.categories = data)
  }
  // modis kvela product romelic tavidanve chans
  getProductsData(){
    this.api.getProducts().subscribe(data => {this.products = data, this.products1 = data});
  }

  // NEW (FILTER FUNCS)
  getFilteredProducts(id:any){
    this.api.getCategoryProduct(id).subscribe(data => this.storeProductData(data))
  }
  storeProductData(data:any){
    this.products = data.products
  }
  onFinalData(data:any){
    this.products = data
  }
  addToCart(data:any){
    let quantity = prompt("Enter Product Quantity")
    if(quantity){
      const body = {
        "quantity": quantity,
        "price": data.price,
        "productId": data.id,
      }
      this.api.addItemToBasket(body).subscribe(data => this.basketInfo());
      alert("Product Successfuly Added To Cart!")
    }
    else {
      alert("Please Enter Quantity!")
    }
  }
  
  basketInfo(){
    this.api.getBasketItems().subscribe((data:any) => {this.basketLength = data.length, this.sendSubject(), console.log(this.basketLength);
    });
    
  }
  sendSubject(){
    this.basket.subject.next(this.basketLength)
  }
  



  // aq buttonze clickis dros gamodis isev kvela producti da gafiltruli productebi ishleba. aseve monishnuli li-s background colori
  setProducts(){
    this.getProductsData()
    this.activeIndex = ''
  }

  setActive(id:any){
    this.activeIndex = id;
  }

}
