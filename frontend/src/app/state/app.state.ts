import { AuthState } from "./auth/auth.reducer";
import { ChatState } from "./chat/chat.reducer";


export interface AppState {
    chats: ChatState;
    auth: AuthState;
}
