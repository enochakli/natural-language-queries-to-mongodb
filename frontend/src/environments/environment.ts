const baseUrl = `${window.location.protocol}//${window.location.host}`;
export const environment = {
    production: true,
    baseUrl,
    chatsUrl: `${baseUrl}/api/chats`,
    authUrl: `${baseUrl}/api/users`,
};
