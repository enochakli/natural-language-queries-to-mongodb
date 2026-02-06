import { Message } from "./message.interface";
import { NetworkStatus } from "./network-status.interface";

export interface Chat extends NetworkStatus {
    id: string;
    title: string;
    messages: Message[] | null;
    hasDataset: boolean;
}
