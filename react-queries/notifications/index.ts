export const notificationQueries = {
  getNotifications: {
    key: "get-notifications",
    endpoint: "/notifications",
  },
  getUnreadNotifications: {
    key: "get-unread-notifications",
    endpoint: "/notifications/unread",
  },
  deleteNotification: {
    key: "delete-notification",
    endpoint: "/notifications/:id",
  },
  markNotificationAsRead: {
    key: "mark-notification-as-read",
    endpoint: "/notifications/:id/read",
  },
  markAllNotificationsAsRead: {
    key: "mark-all-notifications-as-read",
    endpoint: "/notifications/read-all",
  },
};
