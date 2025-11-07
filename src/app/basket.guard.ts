import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { ApiService } from './api.service';
import { BasketOpenerService } from './basket-opener.service';
import { map, take } from 'rxjs';

export const basketGuard: CanActivateFn = (route, state) => {
  const basketService = inject(BasketOpenerService)

  return basketService.subject.pipe(
    take(1),
    map(data => {
      const lengthh = data;
      return lengthh !== 0;
    })
  );
};
