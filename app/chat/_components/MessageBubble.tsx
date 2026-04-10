"use client"

import type { Message } from "./types"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className={cn("flex gap-3 max-w-[80%]", message.isCurrentUser ? "ml-auto flex-row-reverse" : "mr-auto")}>
      {!message.isCurrentUser && (
        <Avatar className="w-8 h-8 mt-1">
          <AvatarFallback className="bg-gray-100 text-gray-600 text-xs">
            {message.senderName.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      )}

      <div className={cn("flex flex-col gap-1", message.isCurrentUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "px-4 py-2 rounded-2xl max-w-full break-words",
            message.isCurrentUser
              ? "bg-blue-600 text-white rounded-br-md"
              : "bg-white border border-gray-200 text-gray-900 rounded-bl-md",
          )}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>

        <div
          className={cn(
            "flex items-center gap-2 text-xs text-gray-500",
            message.isCurrentUser ? "flex-row-reverse" : "flex-row",
          )}
        >
          <span>{message.isCurrentUser ? "You" : message.senderName}</span>
          <span>•</span>
          <span>{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  )
}
