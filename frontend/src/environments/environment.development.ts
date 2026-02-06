const baseUrl = 'http://localhost:5000';
export const environment = {
    production: false,
    baseUrl,
    chatsUrl: `${baseUrl}/api/chats`,
    authUrl: `${baseUrl}/api/users`,
};
