import { createReducer, on } from "@ngrx/store";
import { NetworkStatus } from "../../../interfaces/network-status.interface";
import { immerOn } from "ngrx-immer/store";
import { clearAuthData, login, logout, signup, UserData } from "./auth.actions";


export interface AuthState extends NetworkStatus {
    identity: string | null;
    email: string | null;
    token: string | null;
}

export const initialState: AuthState = {
    identity: null,
    email: null,
    token: null,

    loading: false,
    error: null,
};

const loadInitialState = (): AuthState => {
    const userDataJson = localStorage.getItem('user');
    if(!userDataJson) return initialState;
    try {
        const userData: UserData = JSON.parse(userDataJson);
        if(userData.identity && userData.token && userData.email) {
            return {
                ...initialState,
                ...userData,
            };
        }
    } catch {
        return initialState;
    }
    return initialState;
};
const saveState = (state: AuthState) => {
    if(!state.identity || !state.token || !state.email) {
        localStorage.removeItem('user');
        return;
    }

    const userData: UserData = {
        identity: state.identity,
        email: state.email,
        token: state.token,
    };
    localStorage.setItem('user', JSON.stringify(userData));
}

const signRequest = (state: AuthState) => { state.loading = true; };
const signSuccess = (state: AuthState, action: UserData) => {
    state.loading = false;
    state.error = null;
    state.identity = action.identity;
    state.token = action.token;
    state.email = action.email;
    saveState(state);
};
const signFailure = (state: AuthState, action: { error: string }) => {
    state.loading = false;
    state.error = action.error;
};

export const authReducer = createReducer(
    loadInitialState(),

    immerOn(login.request, signRequest),
    immerOn(login.success, signSuccess),
    immerOn(login.failure, signFailure),

    immerOn(logout.request, (state) => { state.loading = true; }),
    immerOn(logout.success, (state) => {
        state.loading = false;
        state.error = null;
        state.identity = null;
        state.token = null;
        state.email = null;
        saveState(state);
    }),
    immerOn(logout.failure, (state, action) => {
        state.loading = false;
        state.error = action.error;
    }),

    immerOn(signup.request, signRequest),
    immerOn(signup.success, signSuccess),
    immerOn(signup.failure, signFailure),

    on(clearAuthData, () => ({...initialState})),
);
