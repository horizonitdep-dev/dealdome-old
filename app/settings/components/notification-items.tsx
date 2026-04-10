"use client";

import { Bell, Check, Clock, Loader, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Notification } from "@/interfaces/notification/notifications";
import { formatTimestamp } from "@/lib/utils";

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
  status: boolean;
}

export function NotificationItem({
  notification,
  onMarkAsRead,
  onDelete,
  isDeleting = false,
  status,
}: NotificationItemProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "abc":
        return "bg-blue-100 text-blue-800";
      case "urgent":
        return "bg-red-100 text-red-800";
      case "info":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="mb-3 transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
              <Bell className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-sm">{notification.title}</h3>
                {notification.type && (
                  <Badge
                    variant="secondary"
                    className={getTypeColor(notification.type)}
                  >
                    {notification.type}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {notification.message}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {!status && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMarkAsRead?.(notification._id)}
                className="h-8 w-8 p-0"
              >
                <Check className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete?.(notification._id)}
              className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
            >
              {isDeleting ? (
                <Loader className="animate-spin h-4 w-4" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 flex items-center justify-between">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{formatTimestamp(notification.createdAt)}</span>
          </div>
        </div>
        <Badge
          className="text-xs font-medium w-fit"
          variant={status ? "default" : "destructive"}
        >
          {status ? "Read" : "unread"}
        </Badge>
      </CardContent>
    </Card>
  );
}
