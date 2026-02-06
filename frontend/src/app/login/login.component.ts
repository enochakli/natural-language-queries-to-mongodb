import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatInputModule } from "@angular/material/input";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { login, signup } from '../state/auth/auth.actions';
import { Actions, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AsyncPipe } from '@angular/common';
import { selectAuthLoading } from '../state/auth/auth.selectors';
import { clearChats } from '../state/chat/chat.actions';
import { MatTabsModule } from '@angular/material/tabs';
import { LoginTabComponent } from "./login-tab.component/login-tab.component";

@Component({
    selector: 'app-login',
    imports: [
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatTabsModule,
    AsyncPipe,
    LoginTabComponent
],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
    private _store = inject(Store);
    public loginForm = {
        labels: {
            email: 'Email',
            password: 'Password',
        },
        formGroup: new FormGroup({
            email: new FormControl('', [Validators.required, Validators.email]),
            password: new FormControl('', [Validators.required, Validators.minLength(3)]),
        }),
    };
    public signupForm = {
        labels: {
            username: 'Username',
            email: 'Email',
            password: 'Password',
        },
        formGroup: new FormGroup({
            username: new FormControl('', [Validators.required, Validators.minLength(3)]),
            email: new FormControl('', [Validators.required, Validators.email]),
            password: new FormControl('', [Validators.required, Validators.minLength(3)]),
        }),
    };
    public authLoading$ = this._store.select(selectAuthLoading);

    constructor(
        actions$: Actions,
        router: Router,
    ) {
        actions$.pipe(
            ofType(login.success, signup.success),
            takeUntilDestroyed(),
        ).subscribe(() => {
            router.navigate(['/']);
        });
    }

    ngOnInit(): void {
        this._store.dispatch(clearChats());
    }

    login(group: FormGroup) {
        if(group.invalid) return;

        this._store.dispatch(login.request({
            user: group.value.email,
            pass: group.value.password,
        }));
    }

    signUp(group: FormGroup) {
        if(group.invalid) return;

        this._store.dispatch(signup.request({
            user: group.value.username,
            email: group.value.email,
            pass: group.value.password,
        }));
    }
}
