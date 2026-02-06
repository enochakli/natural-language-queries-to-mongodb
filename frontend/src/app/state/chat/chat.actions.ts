import { createAction, props } from "@ngrx/store";
import { Chat } from '../../../interfaces/chat.interface';
import { Message } from "../../../interfaces/message.interface";
import { Chats } from '../../../interfaces/chats.interface';

export const createChat = {
    request: createAction('[Chat] Create'),
    success: createAction(
        '[Chat] Create Success',
        props<{ chat: Chat }>(),
    ),
    failure: createAction(
        '[Chat] Create Failure',
        props<{ error: string }>(),
    ),
};

export const renameChat = {
    request: createAction(
        '[Chat] Rename',
        props<{ id: string, newTitle: string }>(),
    ),
    success: createAction(
        '[Chat] Rename Success',
        props<{ id: string, newTitle: string }>(),
    ),
    failure: createAction(
        '[Chat] Rename Failure',
        props<{ id: string, error: string }>(),
    ),
};

export const removeChat = {
    request: createAction(
        '[Chat] Remove',
        props<{ id: string }>(),
    ),
    success: createAction(
        '[Chat] Remove Success',
        props<{ chat: Chat }>(),
    ),
    failure: createAction(
        '[Chat] Remove Failure',
        props<{ id: string, error: string }>(),
    )
};

export const loadChatList = {
    request: createAction('[Chat] Load List'),
    success: createAction(
        '[Chat] Load List Success',
        props<{ chats: Chats }>(),
    ),
    failure: createAction(
        '[Chat] Load List Failure',
        props<{ error: string }>(),
    )
};

export const loadChat = {
    request: createAction(
        '[Chat] Load Chat',
        props<{ id: string }>(),
    ),
    success: createAction(
        '[Chat] Load Chat Success',
        props<{ id: string, messages: Message[] }>(),
    ),
    failure: createAction(
        '[Chat] Load Chat Failure',
        props<{ id: string, error: string }>(),
    ),
};

export const switchToChat = createAction(
    '[Chat] Switch To Chat',
    props<{ id: string }>(),
);

export const sendMessage = {
    request: createAction(
        '[Chat] Send Message',
        props<{ id: string, message: string, model: string }>(),
    ),
    success: createAction(
        '[Chat] Send Message Success',
        props<{ id: string, chatResponse: Message }>(),
    ),
    failure: createAction(
        '[Chat] Send Message Failure',
        props<{ id: string, error: string }>(),
    ),
};

export const uploadDb = {
    request: createAction(
        '[Chat] Upload Model',
        props<{ id: string, file: File }>(),
    ),
    success: createAction(
        '[Chat] Upload Model Success',
        props<{ id: string }>(),
    ),
    failure: createAction(
        '[Chat] Upload Model Failure',
        props<{ id: string, error: string }>(),
    ),
}

export const clearChats = createAction('[Chat] Clear');
