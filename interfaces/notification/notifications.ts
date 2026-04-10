export interface NotificationData {
  key: string;
}

export interface Notification {
  _id: string;
  userId: string;
  token: string;
  title: string;
  read: boolean;
  message: string;
  type: string;
  data: NotificationData;
  sent: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface NotificationResponse {
  statusCode: number;
  timestamp: string;
  data: Notification[];
}
