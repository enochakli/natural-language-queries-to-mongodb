import { inject, Injectable } from "@angular/core";
import { UserData } from "../state/auth/auth.actions";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private _http = inject(HttpClient);

    async login(email: string, password: string): Promise<UserData> {
        return new Promise<UserData>((resolve, reject) => {
            this._http.post<any>(`${environment.authUrl}/login`, {
                email,
                password,
            }).subscribe({
                next: (response) => {
                    resolve({
                        identity: response.user.username,
                        email: response.user.email,
                        token: response.token,
                    });
                },
                error: (error) => {
                    reject(error.error?.error ?? error.message);
                },
            });
        });
    }

    async logout() {
    }

    async signup(username: string, email: string, password: string): Promise<UserData> {
        return new Promise<UserData>((resolve, reject) => {
            this._http.post<any>(`${environment.authUrl}/register`, {
                username,
                email,
                password,
            }).subscribe({
                next: (response) => {
                    resolve(this.login(email, password))
                },
                error: (error) => reject(error.error?.error ?? error.message),
            })
        });
    }
}
