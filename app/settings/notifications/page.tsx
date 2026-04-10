"use client";

import { useState } from "react";
import { Bell, BellOff, Search, Check, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { NotificationItem } from "../components/notification-items";
import { Notification } from "@/interfaces/notification/notifications";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notificationQueries } from "@/react-queries/notifications";
import {
  deleteNotification,
  getAllNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/app/api/notification";

// API fetcher
export default function NotificationsList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const queryClient = useQueryClient();

  const { data, error, isLoading } = useQuery({
    queryKey: [notificationQueries.getNotifications.key],
    queryFn: () => getAllNotifications(),
  });

  const notifications: Notification[] = data?.data || [];

  const { mutateAsync: MarkAsRead } = useMutation({
    mutationKey: [notificationQueries.markNotificationAsRead.key],
    mutationFn: (id: string) => markNotificationAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [notificationQueries.getNotifications.key],
      });
    },
  });

  const { mutateAsync: handleDelete } = useMutation({
    mutationKey: [notificationQueries.markNotificationAsRead.key],
    mutationFn: (id: string) => deleteNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [notificationQueries.getNotifications.key],
      });
      toast.success("Notification deleted successfully");
    },
  });

  const { mutateAsync: markAllRead, isPending } = useMutation({
    mutationKey: [notificationQueries.markNotificationAsRead.key],
    mutationFn: markAllNotificationsAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [notificationQueries.getNotifications.key],
      });
      toast.success("Marked all notifications as read");
    },
  });

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      selectedType === "all" || notification.type === selectedType;
    return matchesSearch && matchesType;
  });

  const unreadCount = notifications.filter((n) => !n.sent).length;
  const uniqueTypes = Array.from(new Set(notifications.map((n) => n.type)));

  if (error) return <div>Failed to load notifications</div>;
  if (isLoading)
    return (
      <div className="flex h-1/2 w-full justify-center items-center">
        <Loader className="animate-spin" />
      </div>
    );

  return (
    <div className="w-full mx-auto px-4 sm:px-0">
      <div className="flex items-center justify-between space-y-5">
        <div className="flex items-center gap-1">
          <Bell className="size-5" />
          <h1 className="text-xl font-semibold">Notifications</h1>

          {unreadCount > 0 && (
            <Badge variant="destructive" className="ml-0">
              {unreadCount}
            </Badge>
          )}
        </div>
        <Button
          variant="outline"
          className="bg-background text-muted-foreground hover:bg-muted/50"
          size="sm"
          onClick={() => markAllRead()}
          disabled={unreadCount === 0}
        >
          {isPending ? (
            <Loader className="animate-spin h-4 w-4" />
          ) : (
            <Check className="h-4 w-4" />
          )}
          {!isPending && "Mark all rea"}d
        </Button>
      </div>

      <div className="space-y-4">
        {/* Search and Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 border border-input bg-background rounded-md text-sm"
          >
            <option value="all">All types</option>
            {uniqueTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications List */}
        <div className="space-y-2">
          {filteredNotifications.length === 0 ? (
            <Card className="text-center py-8">
              <CardContent>
                <BellOff className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-semibold mb-2">No notifications found</h3>
                <p className="text-sm text-muted-foreground">
                  {searchTerm || selectedType !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "You're all caught up! No new notifications."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="max-h-[calc(0vh-16rem)]">
              <ScrollArea className="h-full">
                {filteredNotifications.map((notification) => (
                  <NotificationItem
                    status={notification.read}
                    key={notification._id}
                    notification={notification}
                    onMarkAsRead={() => MarkAsRead(notification._id)}
                    onDelete={() => handleDelete(notification._id)}
                  />
                ))}
              </ScrollArea>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
