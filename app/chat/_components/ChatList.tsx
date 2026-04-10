"use client"

import type { Chat } from "./types"
import { LoadingSkeleton } from "./LoadingSkeleton"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ChatListProps {
  chats: Chat[]
  selectedChatId: string | null
  onChatSelect: (chatId: string) => void
  isLoading: boolean
  type: "user" | "support"
}

export function ChatList({ chats, selectedChatId, onChatSelect, isLoading, type }: ChatListProps) {
  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else if (days === 1) {
      return "Yesterday"
    } else if (days < 7) {
      return date.toLocaleDateString([], { weekday: "short" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  if (isLoading) {
    return (
      <div className="h-full">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900">{type === "user" ? "Your Chats" : "Support"}</h2>
        </div>
        <LoadingSkeleton type="chatList" />
      </div>
    )
  }

  if (chats.length === 0) {
    return (
      <div className="h-full">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900">{type === "user" ? "Your Chats" : "Support"}</h2>
        </div>
        <div className="flex items-center justify-center h-full p-4">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <p className="text-sm font-medium text-gray-900">No chats yet</p>
            <p className="text-xs text-gray-500 mt-1">
              {type === "user" ? "Start chatting about your products" : "Contact support when you need help"}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-900">{type === "user" ? "Your Chats" : "Support"}</h2>
      </div>
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onChatSelect(chat.id)}
            className={cn(
              "p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors",
              selectedChatId === chat.id && "bg-blue-50 border-blue-200",
            )}
          >
            <div className="flex items-start gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={chat.participantAvatar || "/placeholder.svg"} />
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {chat.participantName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-gray-900 truncate">{chat.participantName}</h3>
                  <span className="text-xs text-gray-500 ml-2">{formatTime(chat.lastMessageTime)}</span>
                </div>

                {chat.adTitle && type === "user" && (
                  <p className="text-xs text-blue-600 mb-1 truncate">About: {chat.adTitle}</p>
                )}

                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 truncate flex-1">{chat.lastMessage}</p>
                  {chat.unreadCount > 0 && (
                    <Badge variant="default" className="ml-2 bg-blue-600 text-white text-xs px-2 py-0.5">
                      {chat.unreadCount}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
