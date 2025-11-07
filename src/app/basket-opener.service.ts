import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class BasketOpenerService {
  constructor(public api:ApiService) { }
  public subject = new BehaviorSubject(0)
}
