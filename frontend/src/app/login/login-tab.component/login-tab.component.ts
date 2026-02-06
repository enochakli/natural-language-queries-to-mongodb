import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from "@angular/material/input";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { merge } from 'rxjs';

@Component({
    selector: 'app-login-tab',
    imports: [
        MatButtonModule,
        MatInputModule,
        MatFormFieldModule,
        MatProgressSpinnerModule,
        ReactiveFormsModule,
        FormsModule,
    ],
    templateUrl: './login-tab.component.html',
    styleUrl: './login-tab.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginTabComponent implements OnInit {
    @Input() public groupWithLabels!: { labels: { [name: string]: string }, formGroup: FormGroup };
    @Input() public authLoading!: boolean | null;
    @Input() public submitLabel!: string;
    @Output() public onSubmit = new EventEmitter<FormGroup>();
    public errorMessage = signal('');

    ngOnInit(): void {
        merge(this.groupWithLabels.formGroup.statusChanges, this.groupWithLabels.formGroup.valueChanges)
            .subscribe(() => this._updateErrorMessage());
    }

    private _updateErrorMessage() {
        const group = this.groupWithLabels.formGroup;
        if(group.hasError('required')) {
            this.errorMessage.set('Username and password are required');
        } else if(group.hasError('minLength')) {
            this.errorMessage.set('Username and password must be at least 3 characters long!');
        } else if(group.hasError('email')) {
            this.errorMessage.set('Must be a valid email!');
        }
    }

    getFormControls() {
        return Object.keys(this.groupWithLabels.formGroup.controls).map((key) => {
            const label = this.groupWithLabels.labels[key];
            const control = this.groupWithLabels.formGroup.controls[key];
            return { label, control, key };
        });
    }
}
