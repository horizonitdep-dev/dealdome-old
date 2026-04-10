export const chatSupportQueries = {
  // Chat Sessions
  createChatSession: {
    Key: "create-chat-session",
    endpoint: `/admin-chat/sessions`,
  },
  acceptChatSession: {
    Key: "accept-chat-session",
    endpoint: `/admin-chat/sessions/accept`,
  },
  closeChatSession: {
    Key: "close-chat-session",
    endpoint: `/admin-chat/sessions/close`,
  },
  getChatSessionsForUser: {
    Key: "get-chat-sessions-for-user",
    endpoint: `/admin-chat/sessions/user/:userId`,
  },
  getPendingChatSessions: {
    Key: "get-pending-chat-sessions",
    endpoint: `/admin-chat/sessions/pending`,
  },
  getActiveChatSessionsForAdmin: {
    Key: "get-active-chat-sessions-for-admin",
    endpoint: `/admin-chat/sessions/admin/:adminId`,
  },

  // Chat Messages
  sendChatMessage: {
    Key: "send-chat-message",
    endpoint: `/admin-chat/messages`,
  },
  getChatMessages: {
    Key: "get-chat-messages",
    endpoint: `/admin-chat/messages/:sessionId`,
  },
  markMessagesAsRead: {
    Key: "mark-messages-as-read",
    endpoint: `/admin-chat/messages/read/:sessionId/:recipientId`,
  },
};
