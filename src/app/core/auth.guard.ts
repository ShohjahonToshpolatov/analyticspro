import { inject } from '@angular/core'; import { CanActivateFn, Router } from '@angular/router'; import { StoreService } from './store.service';
export const authGuard: CanActivateFn = () => inject(StoreService).currentUser() ? true : inject(Router).createUrlTree(['/auth']);
