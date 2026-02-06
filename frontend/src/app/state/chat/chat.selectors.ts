import { createSelector } from "@ngrx/store";
import { Chat } from "../../../interfaces/chat.interface";
import { AppState } from "../app.state";
import { ChatState } from "./chat.reducer";
import { Chats } from "../../../interfaces/chats.interface";


export const selectChats = (state: AppState) => state.chats;
export const selectAllChats = createSelector(
    selectChats,
    (state: ChatState) => state.chats,
);
export const selectChatsLoading = createSelector(
    selectChats,
    (state: ChatState) => state.loading,
);
export const selectChatsError = createSelector(
    selectChats,
    (state: ChatState) => state.error,
);

export const selectChat = (id: string) => createSelector(
    selectAllChats,
    (state: Chats) => state[id],
);
export const selectChatLoading = (id: string) => createSelector(
    selectChat(id),
    (state: Chat) => state?.loading ?? true,
);
export const selectChatError = (id: string) => createSelector(
    selectChat(id),
    (state: Chat) => state?.error ?? null,
);
export const selectTitle = (id: string) => createSelector(
    selectChat(id),
    (state: Chat) => state?.title,
);
export const selectMessages = (id: string) => createSelector(
    selectChat(id),
    (state: Chat) => state?.messages ?? [],
);

export const selectCurrentChat = createSelector(
    selectChats,
    (state: ChatState) => state.currentChat ? state.chats[state.currentChat] : null,
);
export const selectCurrentChatLoading = createSelector(
    selectCurrentChat,
    (state: Chat | null) => state?.loading ?? true,
)
export const selectCurrentChatName = createSelector(
    selectCurrentChat,
    (state: Chat | null) => state?.title,
);
