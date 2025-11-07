import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BasketComponent } from './basket/basket.component';
import { basketGuard } from './basket.guard';

const routes: Routes = [
  {path: "", component: HomeComponent},
  {path: "basket", component: BasketComponent, canActivate:[basketGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
