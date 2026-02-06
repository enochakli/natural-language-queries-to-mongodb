import { inject, Injectable } from "@angular/core";
import { Store } from "@ngrx/store";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AppState } from "../app.state";
import { ChatService } from "../../services/chat.service";
import { createChat, loadChat, loadChatList, removeChat, renameChat, sendMessage, uploadDb } from "./chat.actions";
import { catchError, from, map, of, switchMap, withLatestFrom } from "rxjs";
import { selectAllChats } from "./chat.selectors";

@Injectable()
export class ChatEffects {
    private _actions$ = inject(Actions);
    private _store: Store<AppState> = inject(Store);
    private _chatSvc = inject(ChatService);

    loadChatList$ = createEffect(() =>
        this._actions$.pipe(
            ofType(loadChatList.request),
            switchMap(() =>
                from(this._chatSvc.getChatList()).pipe(
                    map((chats) => loadChatList.success({ chats })),
                    catchError((error) => of(loadChatList.failure({ error }))),
                )
            ),
        )
    );

    createChat$ = createEffect(() =>
        this._actions$.pipe(
            ofType(createChat.request),
            switchMap(() =>
                from(this._chatSvc.createChat()).pipe(
                    map((chat) => createChat.success({ chat })),
                    catchError((error) => of(createChat.failure({ error }))),
                )
            ),
        )
    );

    renameChat$ = createEffect(() =>
        this._actions$.pipe(
            ofType(renameChat.request),
            switchMap((action) =>
                from(this._chatSvc.renameChat(action.id, action.newTitle)).pipe(
                    map((newTitle) => renameChat.success({ id: action.id, newTitle })),
                    catchError((error) => of(renameChat.failure({ id: action.id, error }))),
                )
            ),
        )
    );

    removeChat$ = createEffect(() =>
        this._actions$.pipe(
            ofType(removeChat.request),
            withLatestFrom(this._store.select(selectAllChats)),
            switchMap(([action, chats]) =>
                from(this._chatSvc.deleteChat(action.id)).pipe(
                    map(() => removeChat.success({ chat: chats[action.id] })),
                    catchError((error) => of(removeChat.failure({ id: action.id, error }))),
                )
            ),
        )
    );

    sendMessage$ = createEffect(() =>
        this._actions$.pipe(
            ofType(sendMessage.request),
            switchMap((action) =>
                from(this._chatSvc.sendMessage(action.id, action.message, action.model)).pipe(
                    map((chatResponse) => sendMessage.success({ id: action.id, chatResponse })),
                    catchError((error) => of(sendMessage.failure({ id: action.id, error }))),
                )
            ),
        )
    );

    uploadDb$ = createEffect(() =>
        this._actions$.pipe(
            ofType(uploadDb.request),
            switchMap((action) =>
                from(this._chatSvc.uploadDatabase(action.id, action.file)).pipe(
                    map(() => uploadDb.success({ id: action.id })),
                    catchError((error) => of(uploadDb.failure({ id: action.id, error }))),
                )
            ),
        )
    );

    loadChat$ = createEffect(() =>
        this._actions$.pipe(
            ofType(loadChat.request),
            switchMap((action) =>
                from(this._chatSvc.getChatMessages(action.id)).pipe(
                    map((messages) => loadChat.success({ id: action.id, messages })),
                    catchError((error) => of(loadChat.failure({ id: action.id, error }))),
                )
            ),
        )
    );
}
