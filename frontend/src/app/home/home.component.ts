import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { OutputPaneComponent } from "./output-pane/output-pane.component";
import { MatDivider } from "@angular/material/divider";
import { SummaryPaneComponent } from "./summary-pane/summary-pane.component";
import { Store } from '@ngrx/store';
import { selectCurrentChat, selectCurrentChatLoading } from '../state/chat/chat.selectors';
import { AsyncPipe } from '@angular/common';
import { loadChat, loadChatList, uploadDb } from '../state/chat/chat.actions';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIcon } from "@angular/material/icon";

@Component({
    selector: 'app-home',
    imports: [
    OutputPaneComponent,
    MatDivider,
    SummaryPaneComponent,
    AsyncPipe,
    MatCardModule,
    MatButtonModule,
    ReactiveFormsModule,
    FormsModule,
    MatProgressSpinner,
    MatIcon,
],
    templateUrl: './home.html',
    styleUrl: './home.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home implements OnInit {
    private _store = inject(Store);
    public currentChat$ = this._store.select(selectCurrentChat);
    public loading$ = this._store.select(selectCurrentChatLoading);
    private _currentChat = this._store.selectSignal(selectCurrentChat);
    public form = new FormGroup({
        dataset: new FormControl<File | null>(null, [Validators.required]),
    });

    constructor() {
        this.currentChat$.pipe(takeUntilDestroyed()).subscribe((currentChat) => {
            if(currentChat?.hasDataset && currentChat?.messages === null) {
                this._store.dispatch(loadChat.request({ id: currentChat.id }));
            }
        });
    }

    ngOnInit(): void {
        this._store.dispatch(loadChatList.request());
    }

    public submitForm() {
        const formData = {
            file: this.form.value.dataset!,
            id: this._currentChat()!.id,
        };
        this._store.dispatch(uploadDb.request(formData));
    }

    // Source: https://stackoverflow.com/a/74646322
    public onFilePicked(event: Event) {
        const files = (event.target as HTMLInputElement).files;
        const file = !files || files?.length === 0 ? null : files[0];
        this.form.patchValue({ dataset: file });
    }
}
