import { ChangeDetectionStrategy, Component, Input, OnInit } from '@angular/core';
import { Message } from '../../../../interfaces/message.interface';
import { MatColumnDef, MatHeaderCell, MatHeaderRowDef, MatCellDef, MatTableModule } from "@angular/material/table";

@Component({
    selector: 'app-message-table',
    imports: [
        MatColumnDef,
        MatHeaderCell,
        MatHeaderRowDef,
        MatCellDef,
        MatTableModule,
    ],
    templateUrl: './message-table.component.html',
    styleUrl: './message-table.component.css',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageTableComponent implements OnInit {
    @Input() public messageContent!: string;
    public message: any[] = [''];

    public keys: string[] = [];

    ngOnInit(): void {
        try {
            this.message = JSON.parse(this.messageContent);
            this.keys = Object.keys(this.message[0]);
            console.log(this.message);
            console.log(this.keys);
        } catch {
            this.message = [this.messageContent];
        }
    }
}
