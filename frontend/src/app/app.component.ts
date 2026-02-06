import { Component, inject, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./header/header.component";
import { MatSidenavContainer, MatSidenav, MatSidenavContent } from '@angular/material/sidenav';
import { SidebarComponent } from "./sidebar/sidebar.component";
import { Store } from '@ngrx/store';
import { createChat, loadChatList, removeChat, renameChat, sendMessage } from './state/chat/chat.actions';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Actions, ofType } from '@ngrx/effects';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { login, logout, signup } from './state/auth/auth.actions';
import { selectIdentity } from './state/auth/auth.selectors';
import { map } from 'rxjs';

@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        HeaderComponent,
        SidebarComponent,
        MatSidenavContainer,
        MatSidenav,
        MatSidenavContent,
    ],
    templateUrl: './app.html',
    styleUrl: './app.css',
})
export class AppComponent {
    @ViewChild('sidenav') private _sidenav!: MatSidenav;
    public sidenavOpen = true;
    private _store = inject(Store);

    public isAuthed$ = this._store.select(selectIdentity).pipe(
        map((id) => id !== null)
    );
    private _isAuthed = toSignal(this.isAuthed$, { requireSync: true });

    constructor(
        private _snackbar: MatSnackBar,
        actions: Actions,
    ) {
        this.isAuthed$.pipe(takeUntilDestroyed()).subscribe((isAuthed) => {
            if(!isAuthed) {
                this.sidenavOpen = false;
            }
        });

        actions.pipe(
            ofType(createChat.success),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar('Created new chat');
        });

        actions.pipe(
            ofType(renameChat.success),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Renamed chat to "${action.newTitle}"`);
        });

        actions.pipe(
            ofType(removeChat.success),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Deleted chat "${action.chat.title}"`);
        });

        actions.pipe(
            ofType(createChat.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to create new chat! ${action.error}`);
        });

        actions.pipe(
            ofType(renameChat.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to rename chat! ${action.error}`);
        });

        actions.pipe(
            ofType(removeChat.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to remove chat! ${action.error}`);
        });

        actions.pipe(
            ofType(loadChatList.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to load chats! ${action.error}`);
        });

        actions.pipe(
            ofType(login.success),
            takeUntilDestroyed(),
        ).subscribe(() => {
            this._openSnackbar('Successfully logged in!');
            this.sidenavOpen = true;
        });

        actions.pipe(
            ofType(login.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to login: ${action.error}`);
        });

        actions.pipe(
            ofType(logout.success),
            takeUntilDestroyed(),
        ).subscribe(() => {
            this._openSnackbar('Successfully logged out!');
        });

        actions.pipe(
            ofType(logout.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to logout: ${action.error}`);
        });

        actions.pipe(
            ofType(signup.success),
            takeUntilDestroyed(),
        ).subscribe(() => {
            this._openSnackbar('Welcome! You have been successfully registered.');
            this.sidenavOpen = true;
        });

        actions.pipe(
            ofType(signup.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to sign up: ${action.error}`);
        });

        actions.pipe(
            ofType(sendMessage.failure),
            takeUntilDestroyed(),
        ).subscribe((action) => {
            this._openSnackbar(`Failed to send prompt: ${action.error}`);
        });
    }

    public toggleSidenav() {
        if(!this._isAuthed()) {
            this.sidenavOpen = false;
        } else {
            this._sidenav.toggle();
        }
    }

    private _openSnackbar(message: string) {
        this._snackbar.open(message, '', {
            duration: 3000,
            verticalPosition: 'bottom',
            horizontalPosition: 'left',
        });
    }
}
