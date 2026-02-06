import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, OnInit, Output, Signal, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconButton } from '@angular/material/button';
import { MatRipple } from '@angular/material/core';
import { MatFormField, MatError } from '@angular/material/form-field';
import { MatIcon } from "@angular/material/icon";
import { MatInput } from '@angular/material/input';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { map, merge, Observable } from 'rxjs';
import { Chat } from '../../../interfaces/chat.interface';
import { Store } from '@ngrx/store';
import { selectChatLoading, selectCurrentChat } from '../../state/chat/chat.selectors';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
    selector: 'app-sidebar-list-item',
    imports: [
    MatIcon,
    MatIconButton,
    MatRipple,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatFormField,
    MatInput,
    ReactiveFormsModule,
    MatError,
    AsyncPipe,
    MatProgressSpinnerModule,
],
    templateUrl: './sidebar-list-item.html',
    styleUrl: './sidebar-list-item.css',
    changeDetection: ChangeDetectionStrategy.Default,
})
export class SidebarListItemComponent implements OnInit {
    private _store = inject(Store);
    @Input() public chat!: Chat;
    @Input() public icon = 'more_vert';
    @Output() public onRenameChat = new EventEmitter<string>();
    @Output() public onDeleteChat = new EventEmitter();
    @Output() public onChatSelected = new EventEmitter();

    public loading$!: Observable<boolean>;
    public isSelected$!: Observable<boolean>;

    public isEditing = false;
    public chatName = new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(64)]);
    public errorMessage = signal('');

    constructor() {
        merge(this.chatName.statusChanges, this.chatName.valueChanges)
            .pipe(takeUntilDestroyed())
            .subscribe(() => this.updateErrorMessage());
    }

    public ngOnInit(): void {
        this.loading$ = this._store.select(selectChatLoading(this.chat.id));
        this.loading$.subscribe((loading) => {
            loading ? this.chatName.disable() : this.chatName.enable();
        })
        this.chatName.setValue(this.chat.title);

        this.isSelected$ = this._store.select(selectCurrentChat).pipe(
            map((chat) => chat?.id === this.chat.id)
        );
    }

    public updateErrorMessage() {
        if(this.chatName.hasError('required')) {
            this.errorMessage.set('You must enter a name.');
        } else if(this.chatName.hasError('minlength')) {
            this.errorMessage.set('Name must contain at least 3 characters.');
        } else if(this.chatName.hasError('maxlength')) {
            this.errorMessage.set('Name cannot have more than 64 characters.');
        }
    }

    public cancelEditing() {
        this.isEditing = false;
        this.chatName.setValue(this.chat.title);
    }

    public confirmEdit() {
        this.isEditing = false;
        this.onRenameChat.emit(this.chatName.value!);
    }

    public selectChat() {
        if(this.isEditing) return;
        this.onChatSelected.emit();
    }
}
