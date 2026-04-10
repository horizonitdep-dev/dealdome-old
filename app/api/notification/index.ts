import { NotificationResponse } from "@/interfaces/notification/notifications";
import { notificationQueries } from "@/react-queries/notifications";
import { axiosInstance } from "@/services/api-client";

export const getAllNotifications = async (): Promise<NotificationResponse> => {
  const response = await axiosInstance.get(
    notificationQueries.getNotifications.endpoint
  );

  return response.data;
};

export const deleteNotification = async (id: string): Promise<void> => {
  const response = await axiosInstance.delete(
    notificationQueries.deleteNotification.endpoint.replace(":id", id)
  );
  return response.data;
};

export const markNotificationAsRead = async (id: string) => {
  const response = await axiosInstance.patch(
    notificationQueries.markNotificationAsRead.endpoint.replace(":id", id)
  );
  return response.data;
};

export const markAllNotificationsAsRead = async (): Promise<void> => {
  const response = await axiosInstance.patch(
    notificationQueries.markNotificationAsRead.endpoint
  );
  return response.data;
};
