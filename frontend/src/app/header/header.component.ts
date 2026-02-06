import { ChangeDetectionStrategy, Component, EventEmitter, inject, Output } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconButton, MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";
import { map } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectCurrentChat } from '../state/chat/chat.selectors';
import { selectIdentity, selectAuthLoading } from '../state/auth/auth.selectors';
import { MatMenu, MatMenuItem, MatMenuModule, MatMenuTrigger } from "@angular/material/menu";
import { logout } from '../state/auth/auth.actions';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MatProgressSpinner } from "@angular/material/progress-spinner";

@Component({
    selector: 'app-header',
    imports: [
    MatToolbar,
    MatIconButton,
    MatIcon,
    AsyncPipe,
    MatMenu,
    MatMenuModule,
    MatMenuItem,
    MatMiniFabButton,
    MatMenuTrigger,
    MatProgressSpinner
],
    templateUrl: './header.html',
    styleUrl: './header.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
    @Output() public onToggleSideNav = new EventEmitter();

    private _store = inject(Store);
    public currentChat$ = this._store.select(selectCurrentChat).pipe(
        map((chat) => chat?.title ?? 'Natural Language Queries')
    );
    public identity$ = this._store.select(selectIdentity);
    public authLoading$ = this._store.select(selectAuthLoading);

    constructor(router: Router) {
        this.identity$.pipe(takeUntilDestroyed()).subscribe((identity) => {
            if(identity === null) {
                router.navigate(['/login']);
            }
        });
    }

    public toggleSideNav() {
        this.onToggleSideNav.emit();
    }

    public logout() {
        this._store.dispatch(logout.request());
    }
}
