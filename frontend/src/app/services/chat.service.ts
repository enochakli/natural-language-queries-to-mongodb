import { inject, Injectable } from '@angular/core';
import { Chat } from '../../interfaces/chat.interface';
import { Chats } from '../../interfaces/chats.interface';
import { Message } from '../../interfaces/message.interface';
import { Store } from '@ngrx/store';
import { selectAuth } from '../state/auth/auth.selectors';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    private _http = inject(HttpClient);
    private _store = inject(Store);
    private _user = this._store.selectSignal(selectAuth);

    async getChatList(): Promise<Chats> {
        return new Promise<Chats>((resolve, reject) => {
            const username = this._user().identity;
            this._http.get<any>(`${environment.chatsUrl}/all/${username}`).subscribe({
                next: (response) => {
                    const chats: Chats = {};
                    response.chats.forEach((chat: any) => {
                        const chatState: Chat = {
                            id: chat._id,
                            title: chat.chatName,
                            hasDataset: chat.hasDataset,
                            messages: null,
                            loading: false,
                            error: null,
                        };
                        chats[chat._id] = chatState;
                    });
                    resolve(chats);
                },
                error: (error) => reject(error.error?.error ?? error.message),
            });
        });
    }

    async getChatMessages(id: string): Promise<Message[]> {
        return new Promise<Message[]>((resolve, reject) => {
            this._http.get<any>(`${environment.chatsUrl}/${id}`).subscribe({
                next: (response) => {
                    resolve(response.messages.map((message: any) => {
                        const messageState: Message = {
                            user: message.role === 'user',
                            content: message.content,
                        };
                        return messageState;
                    }));
                },
                error: (error) => reject(error.error?.error ?? error.message),
            });
        });
    }

    async renameChat(id: string, newTitle: string): Promise<string> {
        return new Promise<string>((resolve, reject) => {
            this._http.put<any>(`${environment.chatsUrl}/rename`, {
                chatId: id,
                newName: newTitle,
            }).subscribe({
                next: () => {
                    resolve(newTitle);
                },
                error: (error) => reject(error.error?.error ?? error.message),
            })
        });
    }

    async deleteChat(id: string): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            this._http.delete(`${environment.chatsUrl}/${id}`).subscribe({
                next: () => resolve(),
                error: (error) => reject(error.error?.error ?? error.message),
            });
        });
    }

    async createChat(): Promise<Chat> {
        return new Promise<Chat>((resolve, reject) => {
            const email = this._user().email;
            this._http.post<any>(`${environment.chatsUrl}/start`, {
                user: {
                    email
                },
            }).subscribe({
                next: (response) => {
                    resolve({
                        id: response.chatId,
                        title: 'New Chat',
                        hasDataset: false,
                        messages: [],
                        loading: false,
                        error: null,
                    });
                },
                error: (error) => reject(error.error?.error ?? error.message),
            });
        });
    }

    async sendMessage(id: string, message: string, model: string): Promise<Message> {
        return new Promise<Message>((resolve, reject) => {
            this._http.post<any>(`${environment.chatsUrl}/message`, {
                chatId: id,
                content: message,
                model,
            }).subscribe({
                next: (response) => {
                    resolve({
                        user: false,
                        content: response.systemMessage.content,
                    });
                },
                error: (error) => reject(error.error?.error ?? error.message),
            });
        });
    }

    async uploadDatabase(id: string, file: File): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            const formData = new FormData();
            formData.append('chatId', id);
            formData.append('dataset', file);

            this._http.post<any>(`${environment.chatsUrl}/upload-dataset`, formData).subscribe({
                next: () => resolve(),
                error: (error) => reject(error.error?.error ?? error.message),
            });
        });
    }
}
