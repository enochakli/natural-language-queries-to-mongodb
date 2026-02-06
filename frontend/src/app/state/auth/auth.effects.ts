import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthService } from "../../services/auth.service";
import { login, logout, signup } from "./auth.actions";
import { catchError, from, map, of, switchMap } from "rxjs";

@Injectable()
export class AuthEffects {
    private _actions$ = inject(Actions);
    private _authSvc = inject(AuthService);

    login$ = createEffect(() =>
        this._actions$.pipe(
            ofType(login.request),
            switchMap((action) =>
                from(this._authSvc.login(action.user, action.pass)).pipe(
                    map((response) => login.success(response)),
                    catchError((error) => of(login.failure({ error }))),
                )
            ),
        )
    );

    logout$ = createEffect(() =>
        this._actions$.pipe(
            ofType(logout.request),
            switchMap(() =>
                from(this._authSvc.logout()).pipe(
                    map(() => logout.success()),
                    catchError((error) => of(logout.failure({ error }))),
                )
            ),
        )
    );

    signup$ = createEffect(() =>
        this._actions$.pipe(
            ofType(signup.request),
            switchMap((action) =>
                from(this._authSvc.signup(action.user, action.email, action.pass)).pipe(
                    map((response) => signup.success(response)),
                    catchError((error) => of(signup.failure({ error }))),
                )
            ),
        )
    );
}
