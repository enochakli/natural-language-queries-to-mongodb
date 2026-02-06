import { createSelector } from "@ngrx/store";
import { AppState } from "../app.state";
import { AuthState } from "./auth.reducer";

export const selectAuth = (state: AppState) => state.auth;
export const selectIdentity = createSelector(
    selectAuth,
    (state: AuthState) => state.identity,
);
export const selectTokens = createSelector(
    selectAuth,
    (state: AuthState) => state.token,
);
export const selectAuthLoading = createSelector(
    selectAuth,
    (state: AuthState) => state.loading,
);
export const selectError = createSelector(
    selectAuth,
    (state: AuthState) => state.error,
);
