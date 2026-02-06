import { createReducer, on } from "@ngrx/store";
import { createChat, renameChat, removeChat, loadChatList, switchToChat, sendMessage, clearChats, uploadDb, loadChat } from "./chat.actions";
import { NetworkStatus } from '../../../interfaces/network-status.interface';
import { immerOn } from "ngrx-immer/store";
import { Chats } from "../../../interfaces/chats.interface";


export interface ChatState extends NetworkStatus {
    chats: Chats;
    currentChat: string | null;
}

export const initialState: ChatState = {
    chats: {},
    currentChat: null,
    loading: false,
    error: null,
};

export const chatReducer = createReducer(
    initialState,

    immerOn(createChat.request, (state) => {state.loading = true}),
    immerOn(createChat.success, (state, action) => {
        state.loading = false;
        state.chats[action.chat.id] = action.chat;
    }),
    immerOn(createChat.failure, (state, action) => {
        state.loading = false;
        state.error = action.error;
    }),

    immerOn(renameChat.request, (state, action) => {
        state.chats[action.id].loading = true;
    }),
    immerOn(renameChat.success, (state, action) => {
        const chat = state.chats[action.id];
        chat.title = action.newTitle;
        chat.loading = false;
        chat.error = null;
    }),
    immerOn(renameChat.failure, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = action.error;
    }),

    immerOn(removeChat.request, (state, action) => {
        state.chats[action.id].loading = true;
    }),
    immerOn(removeChat.success, (state, action) => {
        delete state.chats[action.chat.id];
    }),
    immerOn(removeChat.failure, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = action.error;
    }),

    immerOn(loadChatList.request, (state) => {state.loading = true}),
    immerOn(loadChatList.success, (state, action) => {
        state.loading = false;
        state.chats = action.chats;
    }),
    immerOn(loadChatList.failure, (state, action) => {
        state.loading = false;
        state.error = action.error;
    }),

    on(switchToChat, (state, action) => ({...state, currentChat: action.id})),

    immerOn(sendMessage.request, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = true;
        chat.messages!.push({
            user: true,
            content: action.message,
        });
    }),
    immerOn(sendMessage.success, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = null;
        chat.messages!.push(action.chatResponse);
    }),
    immerOn(sendMessage.failure, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = action.error;
        // Last message should be the one the user tried to send
        chat.messages?.pop();
    }),

    on(clearChats, () => initialState),

    immerOn(uploadDb.request, (state, action) => {
        state.chats[action.id].loading = true
    }),
    immerOn(uploadDb.success, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = null;
        chat.hasDataset = true;
        chat.messages = [];
    }),
    immerOn(uploadDb.failure, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = action.error;
    }),

    immerOn(loadChat.request, (state, action) => {
        state.chats[action.id].loading = true;
    }),
    immerOn(loadChat.success, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = null;
        chat.messages = action.messages;
    }),
    immerOn(loadChat.failure, (state, action) => {
        const chat = state.chats[action.id];
        chat.loading = false;
        chat.error = action.error;
    }),
);
