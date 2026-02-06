import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from "@angular/material/card";

@Component({
    selector: 'app-message',
    imports: [MatCardModule],
    templateUrl: './message.component.html',
    styleUrl: './message.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageComponent {
    @Input() public fromUser!: boolean;
}
