import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Chat } from '../../interfaces/chat.interface';
import { MatListSubheaderCssMatStyler, MatDivider } from '@angular/material/list';
import { SidebarListItemComponent } from "./sidebar-list-item/sidebar-list-item.component";
import { MatIcon } from "@angular/material/icon";
import { MatButton } from '@angular/material/button';
import { Store } from '@ngrx/store';
import { selectAllChats, selectChatsLoading } from '../state/chat/chat.selectors';
import { createChat, removeChat, renameChat, switchToChat } from '../state/chat/chat.actions';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { map } from 'rxjs';

@Component({
    selector: 'app-sidebar',
    imports: [
        MatListSubheaderCssMatStyler,
        MatDivider,
        MatButton,
        SidebarListItemComponent,
        MatIcon,
        AsyncPipe,
        MatProgressSpinnerModule,
    ],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
    private _store = inject(Store);
    public chats$ = this._store.select(selectAllChats).pipe(
        map((chats) => Object.values(chats))
    );
    public loading$ = this._store.select(selectChatsLoading);

    public renameChat(chat: Chat, newName: string) {
        this._store.dispatch(renameChat.request({ id: chat.id, newTitle: newName }));
    }

    public deleteChat(chat: Chat) {
        this._store.dispatch(removeChat.request({ id: chat.id }));
    }

    public selectChat(chat: Chat) {
        this._store.dispatch(switchToChat({ id: chat.id }));
    }

    public newChat() {
        this._store.dispatch(createChat.request());
    }
}
