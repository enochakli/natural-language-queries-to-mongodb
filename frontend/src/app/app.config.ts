import { ApplicationConfig, isDevMode, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideEffects } from '@ngrx/effects';
import { chatReducer } from './state/chat/chat.reducer';
import { ChatEffects } from './state/chat/chat.effects';
import { authReducer } from './state/auth/auth.reducer';
import { AuthEffects } from './state/auth/auth.effects';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { httpClientInterceptors } from './http-client-interceptors';
import { environment } from '../environments/environment';

const ngrx = [
    provideStore({
        chats: chatReducer,
        auth: authReducer,
    }),
    provideEffects([
        ChatEffects,
        AuthEffects,
    ]),
];

if(!environment.production) {
    ngrx.push(
        provideStoreDevtools({
            maxAge: 25,
            logOnly: !isDevMode(),
            trace: false,
            traceLimit: 75,
            connectInZone: true,
        }),
    );
}

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(
            routes,
            withHashLocation(),
        ),
        ...ngrx,
        provideHttpClient(
            withInterceptors(httpClientInterceptors),
        ),
    ]
};
