import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { selectTokens } from "./state/auth/auth.selectors";

function authRequestInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
    const token = inject(Store).selectSignal(selectTokens)();
    return token ? next(req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`),
    })) : next(req);
}

export const httpClientInterceptors = [authRequestInterceptor];
