import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { MessageComponent } from "../message/message.component";
import { QueryOutput } from '../../../models/query-output.model';
import { MatTableModule } from '@angular/material/table';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectCurrentChat } from '../../state/chat/chat.selectors';
import { Actions, ofType } from '@ngrx/effects';
import { sendMessage } from '../../state/chat/chat.actions';

@Component({
    selector: 'app-output-pane',
    imports: [
        MessageComponent,
        MatTableModule,
        AsyncPipe,
    ],
    templateUrl: './output-pane.component.html',
    styleUrl: './output-pane.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OutputPaneComponent implements AfterViewInit {
    @ViewChild('messagesContainer') messagesContainer!: ElementRef;
    private _store = inject(Store);
    public queryOutputs$: Observable<QueryOutput[]> = this._store.select(selectCurrentChat).pipe(
        map((chat) => (
            chat?.messages ?
            chat?.messages
                .map((message) => message.output ?? [])
                .filter((output) => output != undefined)
                .flat()
                ?? []
                : []
        ))
    );

    private _currentChat = this._store.selectSignal(selectCurrentChat);

    constructor(actions: Actions) {
        actions.pipe(
            ofType(
                sendMessage.request,
                sendMessage.success,
                sendMessage.failure,
            ),
            takeUntilDestroyed(),
            map(
                (action) => action.id === this._currentChat()?.id
            )
        ).subscribe(() => this._scrollToBottom());
    }

    ngAfterViewInit(): void {
        this._scrollToBottom();
    }

    private _scrollToBottom() {
        if(!this.messagesContainer) return;
        setTimeout(() =>
            this.messagesContainer.nativeElement.scrollTo(0, this.messagesContainer.nativeElement.scrollHeight),
            1
        );
    }


    public toDataSource(table: string[][]) {

    }
}
