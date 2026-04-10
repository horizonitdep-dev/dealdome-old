/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, MessageCircle, Circle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Chat } from "@/types/chat";
import { cn } from "@/lib/utils";
import { useChatService } from "@/contexts/chat-provider";
import { useUserSessionStore } from "@/store/user-session";

interface ChatSidebarProps {
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
}

export function ChatSidebar({
  selectedChatId,
  onChatSelect,
}: ChatSidebarProps) {
  const { subscribeToChats } = useChatService();
  const [chats, setChats] = useState<Chat[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const { user } = useUserSessionStore((s) => s);

  const currentUser = user;

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = subscribeToChats(user?._id, (updatedChats) => {
      setChats(updatedChats);
      setIsLoading(false);
    });

    return unsubscribe;
  }, [currentUser]);

  const filteredChats = useMemo(() => {
    if (!searchQuery) return chats;

    return chats?.filter((chat) => {
      const otherParticipant = chat?.participantDetails?.find(
        (p) => p.userId !== user?._id
      );

      if (!otherParticipant) return false;
      return (
        (otherParticipant?.name ?? "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        chat.lastMessage.content
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        chat.ad?.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [chats, searchQuery, currentUser]);

  const sortedChats = useMemo(() => {
    const toDate = (value: any) => {
      // Firestore Timestamp has a toDate() method
      if (value && typeof value.toDate === "function") {
        return value.toDate();
      }
      return new Date(value);
    };

    return [...filteredChats].sort(
      (a, b) => toDate(b.updatedAt)?.getTime() - toDate(a.updatedAt)?.getTime()
    );
  }, [filteredChats]);

  const formatTime = (date?: Date) => {
    if (!date) return ""; // or return a fallback like "N/A"

    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (days === 1) {
      return "Yesterday";
    } else if (days < 7) {
      return date.toLocaleDateString([], { weekday: "short" });
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
    }
  };

  const getOtherParticipant = (chat: Chat) => {
    return chat.participantDetails?.find((p) => p.userId !== user?._id);
  };

  if (isLoading) {
    return (
      <div className="w-full h-full bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="h-10 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="p-4 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src={currentUser?.image || "/placeholder.svg"} />
            <AvatarFallback className="bg-blue-100 text-blue-600">
              {(currentUser?.firstName || "USER").charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-900">{currentUser?.name}</h2>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <Circle className="w-2 h-2 fill-current" />
              Online
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {sortedChats.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <MessageCircle className="w-12 h-12 text-gray-300 mb-4" />
            <h3 className="font-medium text-gray-900 mb-2">No chats found</h3>
            <p className="text-sm text-gray-500">
              {searchQuery
                ? "Try a different search term"
                : "Start a conversation to see it here"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {sortedChats.map((chat) => {
              const otherParticipant = getOtherParticipant(chat);
              const unreadCount = currentUser
                ? chat?.unreadCount?.[user?._id] || 0
                : 0;
              const isSelected = selectedChatId === chat.id;

              return (
                <div
                  key={chat.id}
                  onClick={() => onChatSelect(chat.id)}
                  className={cn(
                    "p-4 cursor-pointer hover:bg-gray-50 transition-colors",
                    isSelected &&
                      "bg-blue-50 border-r-2 border-b-0 border-blue-500"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={otherParticipant?.image || "/placeholder.svg"}
                        />
                        <AvatarFallback className="bg-gray-100 text-gray-600">
                          {(otherParticipant?.name || "User")
                            .charAt(0)
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      {/* {otherParticipant?.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                      )} */}
                    </div>

                    <div className="flex-1  min-w-0">
                      <div className="flex items-center  justify-between mb-1">
                        <h3 className="font-medium text-gray-900 truncate">
                          {otherParticipant?.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            {formatTime(
                              chat.lastMessage.createdAt &&
                                typeof (chat.lastMessage.createdAt as any)
                                  .toDate === "function"
                                ? (chat.lastMessage.createdAt as any).toDate()
                                : chat.lastMessage.createdAt
                            )}
                          </span>
                        </div>
                      </div>

                      {chat.ad && (
                        <p className="text-xs capitalize text-blue-600 mb-1 truncate">
                          AD: {chat.ad.title}
                        </p>
                      )}

                      {currentUser &&
                        (() => {
                          const otherParticipantId = chat.participants.find(
                            (p) => p !== user?._id
                          );
                          return otherParticipantId &&
                            chat.typing[otherParticipantId] ? (
                            <p className="text-sm text-gray-600 truncate">
                              Typing...
                            </p>
                          ) : (
                            <p className="text-sm text-gray-600 truncate">
                              {chat.lastMessage.senderId === user?._id
                                ? "You: "
                                : ""}
                              {chat.lastMessage.content}
                            </p>
                          );
                        })()}
                    </div>
                    {chat.lastMessage.senderId !== user?._id &&
                      unreadCount > 0 && (
                        <Badge
                          variant="default"
                          className="bg-blue-600 text-white text-xs px-2 py-0.5"
                        >
                          {unreadCount}
                        </Badge>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
