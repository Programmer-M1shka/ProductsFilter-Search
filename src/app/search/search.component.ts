import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit {
  ngOnInit(): void {
  }
  @Output() inputValue: EventEmitter<any> = new EventEmitter()
  byName?:any;
  byPrice?:any;

  
  emmit(){ 
    this.inputValue.emit(
      {name: this.byName, 
       price: this.byPrice})
  }
  submit(){
    this.emmit()
  }
}
