import { Routes } from '@angular/router';
import { Home } from './home/home.component';
import { authGuard, unauthGuard } from './auth.guard';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        canActivate: [authGuard],
    },
    {
        path: 'login',
        component: LoginComponent,
        canActivate: [unauthGuard],
    },
];
