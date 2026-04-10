/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Send,
  Loader,
  Circle,
  ChevronLeft,
  AlertCircleIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Chat, Message } from "@/types/chat";
import { cn, formatCurrency } from "@/lib/utils";
import { useChatService } from "@/contexts/chat-provider";
import Image from "next/image";
import { sendMessage } from "@/helpers/start-chat";
import { doc, onSnapshot } from "@firebase/firestore";
import { db } from "@/firebase/firebase";
import { toast } from "sonner";
import DeleteChatDialog from "./delete-chat-dialog";
import { useUserSessionStore } from "@/store/user-session";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
interface ChatWindowProps {
  chatId: string;
  chat: Chat;
  onGoBack?: () => void;
}

export function ChatWindow({ chatId, chat, onGoBack }: ChatWindowProps) {
  const {
    subscribeToMessages,
    markChatAsRead,
    // setTypingStatus,
    subscribeToTyping,
    setUserOnline,
    setUserOffline,
    DeleteChat,
  } = useChatService();

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  // const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isOnline, setIsOnline] = useState(false);
  const { user, accessToken } = useUserSessionStore((s) => s);

  const otherParticipant = chat.participantDetails.find(
    (p) => p.userId !== user?._id
  );

  const scrollToBottom = useCallback(() => {
    if (messagesContainerRef.current) {
      const container = messagesContainerRef.current;
      container.scrollTop = container.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chatId, messages, scrollToBottom]);

  useEffect(() => {
    if (!user) return;

    // set status online
    setUserOnline(user?._id, chatId);

    // Mark as read
    markChatAsRead(chatId, user?._id);

    // Subscribe to messages
    const unsubscribeMessages = subscribeToMessages(
      chatId,
      (updatedMessages) => {
        setMessages(updatedMessages);
        setIsLoading(false);
      }
    );

    // Subscribe to typing indicators
    const unsubscribeTyping = subscribeToTyping(chatId, (users) => {
      setTypingUsers(users.filter((_id) => _id !== user?._id));
    });

    return () => {
      unsubscribeMessages();
      unsubscribeTyping();
      setUserOffline(user?._id, chatId);
    };
  }, [
    chatId,
    user,
    subscribeToMessages,
    subscribeToTyping,
    markChatAsRead,
    setUserOnline,
    setUserOffline,
  ]);

  useEffect(() => {
    if (!otherParticipant?.userId || !chatId) return;

    const presenceRef = doc(db, "chats", chatId);

    const unsubscribeOnline = onSnapshot(presenceRef, (docSnap) => {
      if (docSnap.exists()) {
        const onlineStatus = docSnap.data()?.onlineStatus || {};
        setIsOnline(onlineStatus[otherParticipant.userId] || false);
      }
    });

    return () => unsubscribeOnline();
  }, [otherParticipant?.userId, chatId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user || isSending) return;

    if (!chat.sellerId) return toast.error("Seller ID Not Found Invalid User");
    setIsSending(true);

    try {
      await sendMessage(
        chatId,
        {
          chatId,
          sellerId: chat.sellerId,
          buyerId: chat.buyerId,
          senderId: user?._id,
          content: newMessage.trim(),
          type: "text",
          readBy: { [user?._id]: true },
          status: "sent",
        },
        accessToken as string,
        user?.image as string
      );
      setNewMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);

    if (!user) return;

    // Set typing status
    // setTypingStatus(chatId, user?._id, true);

    // // Clear previous timeout
    // if (typingTimeoutRef.current) {
    //   clearTimeout(typingTimeoutRef.current);
    // }

    // // Set timeout to stop typing
    // typingTimeoutRef.current = setTimeout(() => {
    //   setTypingStatus(chatId, user?._id, false);
    // }, 1000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
    }
  };

  const groupMessagesByDate = (messages: Message[]) => {
    const groups: { [date: string]: Message[] } = {};

    messages.forEach((message) => {
      let dateKey: string;

      if (message.createdAt instanceof Date) {
        dateKey = message.createdAt.toISOString().split("T")[0]; // "2025-07-01"
      } else if (typeof message.createdAt === "string") {
        dateKey = new Date(message.createdAt).toISOString().split("T")[0];
      } else if (
        message.createdAt &&
        typeof (message.createdAt as any).toDate === "function"
      ) {
        dateKey = (message.createdAt as unknown as { toDate: () => Date })
          .toDate()
          .toISOString()
          .split("T")[0];
      } else {
        dateKey = "Unknown Date";
      }

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(message);
    });

    return Object.entries(groups).map(([dateKey, messages]) => ({
      date: new Date(dateKey),
      messages,
    }));
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col h-full">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
              <div className="h-3 bg-gray-200 rounded animate-pulse w-20" />
            </div>
          </div>
        </div>
        <div className="flex-1 p-4 space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-3",
                i % 2 === 0 ? "justify-end" : "justify-start"
              )}
            >
              <div
                className={cn(
                  "max-w-xs p-3 rounded-lg animate-pulse",
                  i % 2 === 0 ? "bg-blue-200" : "bg-gray-200"
                )}
              >
                <div className="h-4 bg-white/50 rounded w-24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const messageGroups = groupMessagesByDate(messages);

  return (
    <div className={cn("flex-1 flex flex-col h-full bg-gray-50")}>
      {/* Chat Header */}
      <div className="p-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button onClick={onGoBack} size={"icon"} variant="ghost">
              <ChevronLeft />
            </Button>
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarImage
                  src={otherParticipant?.image || "/placeholder.svg"}
                />
                <AvatarFallback className="bg-gray-100 text-gray-600">
                  {otherParticipant?.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {/* {otherParticipant?.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              )} */}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                {otherParticipant?.name}
              </h3>
              {/* <p className="text-sm text-gray-500">
                {otherParticipant?.isOnline
                  ? "Online"
                  : otherParticipant?.lastSeen
                  ? `Last seen ${formatTime(otherParticipant.lastSeen)}`
                  : "Offline"}
              </p> */}
              <div className="flex items-center gap-2">
                {isOnline && (
                  <div className="flex items-center gap-1 text-sm text-green-600">
                    <Circle className="w-2 h-2 fill-current" />
                  </div>
                )}
                <p
                  className={cn(isOnline ? "text-green-500" : "text-gray-500")}
                >
                  {isOnline ? "Online" : "Offline"}
                </p>
              </div>
            </div>
          </div>
          <DeleteChatDialog
            chatId={chat.id}
            DeleteChat={DeleteChat}
            onGoBack={onGoBack}
          />
        </div>

        {chat.ad && (
          <div className="mt-3 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-3">
              <Image
                src={chat.ad?.images[0] || "/placeholder.svg"}
                alt={chat.ad?.title}
                width={48}
                height={48}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div>
                <h4 className="font-medium text-secondary-40 text-body1 capitalize truncate">
                  {chat.ad.title}
                </h4>
                <p className="text-sm text-blue-600">
                  {formatCurrency(chat.ad.price)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-4"
        ref={messagesContainerRef}
      >
        {messageGroups.map(({ date, messages }) => (
          <div key={date.toDateString()}>
            {/* Date separator */}
            <div className="flex items-center justify-center mb-4">
              <div className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-600">
                {formatDate(date)}
              </div>
            </div>

            {/* Messages for this date */}
            <div className="space-y-3">
              {messages.map((message) => {
                const isCurrentUser = message.senderId === user?._id;

                const sender = chat.participantDetails.find(
                  (p) => p.userId === message.senderId
                );
                // const otherUserId =
                //   message.sellerId === currentUser?.id
                //     ? message.buyerId
                //     : message.sellerId;

                // const hasOtherUserRead = message.readBy?.[otherUserId] === true;

                return (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3 max-w-[80%]",
                      isCurrentUser ? "ml-auto flex-row-reverse" : "mr-auto"
                    )}
                  >
                    {!isCurrentUser && (
                      <Avatar className="w-8 h-8 mt-1">
                        <AvatarImage
                          src={sender?.image || "/placeholder.svg"}
                        />
                        <AvatarFallback className="bg-gray-100 text-gray-600 text-xs">
                          {sender?.name?.charAt(0).toUpperCase() || "?"}
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div
                      className={cn(
                        "flex flex-col gap-1",
                        isCurrentUser ? "items-end" : "items-start"
                      )}
                    >
                      <div
                        className={cn(
                          "px-4 py-2 rounded-2xl max-w-full break-words",
                          isCurrentUser
                            ? "bg-blue-600 text-white rounded-br-md"
                            : "bg-white border border-gray-200 text-gray-900 rounded-bl-md"
                        )}
                      >
                        <p className="text-sm leading-relaxed">
                          {message.content}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>
                          {message.createdAt
                            ? formatTime(message.createdAt as Date)
                            : "--:--"}
                        </span>
                        {/* {isCurrentUser && hasOtherUserRead && (
                          <span className="text-blue-600">
                            <CheckCheck size={15} />
                          </span>
                        )} */}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {typingUsers.length > 0 && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <Avatar className="w-8 h-8 mt-1">
              <AvatarImage
                src={otherParticipant?.image || "/placeholder.svg"}
              />
              <AvatarFallback className="bg-gray-100 text-gray-600 text-xs">
                {otherParticipant?.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                />
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="p-4 bg-white border-t border-gray-200">
        {chat.buyerId ? (
          <div className="flex gap-3">
            <Input
              value={newMessage}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1"
              disabled={isSending}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() || isSending}
              size="lg"
            >
              {isSending ? (
                <Loader className="animate-spin" />
              ) : (
                <Send className="size-8" />
              )}
            </Button>
          </div>
        ) : (
          <div className="grid w-full items-start gap-4">
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertTitle>Cant send message to this user.</AlertTitle>
              <AlertDescription>
                <p>Seems like there is an issue with this user&apos; account</p>
              </AlertDescription>
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
}
