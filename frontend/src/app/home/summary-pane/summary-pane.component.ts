import { ChangeDetectionStrategy, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Message } from '../../../interfaces/message.interface';
import { MatCardModule } from '@angular/material/card';
import { MatInput, MatInputModule, MatSuffix } from "@angular/material/input";
import { MatIconButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { FormsModule } from '@angular/forms';
import { MessageComponent } from "../message/message.component";
import { MatFormFieldModule } from '@angular/material/form-field';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectCurrentChat, selectCurrentChatLoading } from '../../state/chat/chat.selectors';
import { sendMessage } from '../../state/chat/chat.actions';
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { Actions, ofType } from '@ngrx/effects';
import { MatSelectModule } from "@angular/material/select";
import { MatMenu, MatMenuItem, MatMenuTrigger } from "@angular/material/menu";
import { MessageTableComponent } from "./message-table.component/message-table.component";

@Component({
    selector: 'app-summary-pane',
    imports: [
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatInput,
    MatSuffix,
    MatIconButton,
    MatIcon,
    FormsModule,
    MessageComponent,
    AsyncPipe,
    MatProgressBarModule,
    MatSelectModule,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MessageTableComponent
],
    templateUrl: './summary-pane.component.html',
    styleUrl: './summary-pane.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SummaryPaneComponent {
    @ViewChild('messagesContainer') messagesContainer!: ElementRef;
    private _store = inject(Store);
    public messages$: Observable<Message[]> = this._store.select(selectCurrentChat).pipe(
        map((chat) => chat?.messages ?? [])
    );
    public loading$: Observable<boolean> = this._store.select(selectCurrentChatLoading);
    public isThinking$: Observable<boolean> = this.messages$.pipe(
        map((messages) => messages.length > 0 && messages[messages.length - 1].user)
    )
    public userMessageText = '';

    public models = [
        { label: 'Llama 3.1 8B', value: 'llama-3.1-8b-instant' },
        { label: 'Llama 3.3 70B', value: 'llama-3.3-70b-versatile' },
        { label: 'Llama Guard 4 12B', value: 'meta-llama/llama-guard-4-12b' },
        { label: 'GPT OSS 120B', value: 'openai/gpt-oss-120b' },
        { label: 'GPT OSS 20B', value: 'openai/gpt-oss-20b' },
        { label: 'Whisper', value: 'whisper-large-v3' },
        { label: 'Whisper Large V3 Turbo', value: 'whisper-large-v3-turbo' },
    ];
    public selectedModel = this.models.find((model) => model.value === 'openai/gpt-oss-20b')!;

    private _loading = this._store.selectSignal(selectCurrentChatLoading);
    private _chatId = toSignal(this._store.select(selectCurrentChat).pipe(map((chat) => chat?.id)), { requireSync: true });

    constructor(actions: Actions,) {
        actions.pipe(
            ofType(
                sendMessage.request,
                sendMessage.success,
                sendMessage.failure,
            ),
            takeUntilDestroyed(),
            map(
                (action) => action.id === this._chatId()
            )
        ).subscribe(() => this._scrollToBottom());
    }

    public sendMessage() {
        if(!this.userMessageText) return;
        this._store.dispatch(sendMessage.request({ id: this._chatId()!, message: this.userMessageText, model: this.selectedModel.value }))
        this.userMessageText = '';
    }

    public onKeyPress(event: KeyboardEvent) {
        if(this._loading()) return;
        if(event.key == 'Enter') {
            this.sendMessage();
        }
    }

    private _scrollToBottom() {
        if(!this.messagesContainer) return;
        setTimeout(() =>
            this.messagesContainer.nativeElement.scrollTo(0, this.messagesContainer.nativeElement.scrollHeight),
            1
        );
    }

    public getMessageContent(message: Message) {

    }
}
