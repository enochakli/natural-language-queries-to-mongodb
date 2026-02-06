import { createAction, props } from "@ngrx/store";

export interface UserData {
    identity: string;
    email: string;
    token: string;
}

export const login = {
    request: createAction(
        '[Auth] Login',
        props<{ user: string, pass: string, }>(),
    ),
    success: createAction(
        '[Auth] Login Success',
        props<UserData>(),
    ),
    failure: createAction(
        '[Auth] Login Failure',
        props<{ error: string }>(),
    ),
};

export const logout = {
    request: createAction('[Auth] Logout'),
    success: createAction('[Auth] Logout Success'),
    failure: createAction(
        '[Auth] Logout Failure',
        props<{ error: string }>(),
    ),
};

export const signup = {
    request: createAction(
        '[Auth] Sign Up',
        props<{ email: string, user: string, pass: string, }>(),
    ),
    success: createAction(
        '[Auth] Sign Up Success',
        props<UserData>(),
    ),
    failure: createAction(
        '[Auth] Sign Up Failure',
        props<{ error: string }>(),
    ),
}

export const clearAuthData = createAction('[Auth] Clear Data');
