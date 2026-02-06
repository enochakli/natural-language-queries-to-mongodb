import { inject } from '@angular/core';
import { RedirectCommand, Router, type CanActivateFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectIdentity } from './state/auth/auth.selectors';

export const authGuard: CanActivateFn = (route, state) => {
    const store = inject(Store);
    const identity = store.selectSignal(selectIdentity);
    if (identity() === null) {
        const router = inject(Router);
        const loginPath = router.parseUrl("/login");
        return new RedirectCommand(loginPath, {
            skipLocationChange: true,
        });
    }
    return true;
};

export const unauthGuard: CanActivateFn = (route, state) => {
    const store = inject(Store);
    const identity = store.selectSignal(selectIdentity);
    if (identity() !== null) {
        const router = inject(Router);
        const loginPath = router.parseUrl("/");
        return new RedirectCommand(loginPath, {
            skipLocationChange: true,
        });
    }

    return true;
};
