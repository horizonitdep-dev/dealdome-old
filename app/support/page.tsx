/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import {
  Search,
  Send,
  ArrowDown,
  ArrowLeft,
  MessageSquare,
  User,
  Loader,
  Smile,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LoadingSkeleton } from "../chat/_components";
import { AdminChatSession, useAdminChat } from "@/hooks/use-admin-chat";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { chatSupportQueries } from "@/react-queries/support";
import { createChatSession } from "../api/chat-support";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";
import { useUserSessionStore } from "@/store/user-session";

export default function SupportChat() {
  const [selectedChat, setSelectedChat] = useState<AdminChatSession | null>(
    null
  );
  const { user } = useUserSessionStore((s) => s);

  const [userQuery, setuserQuery] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewMessageIndicator, setShowNewMessageIndicator] = useState(false);

  const [isMobileView, setIsMobileView] = useState(false);
  const [showChatWindow, setShowChatWindow] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement | null>(null);
  const [showEmojis, setShowEmojis] = useState(false);
  const { chatList, loadingChats, messages, loadingMessages, sendMessage } =
    useAdminChat(
      {
        _id: user?._id as string,
        firstName: user?.firstName as string,
      },
      selectedChat?.id
    );
  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 1024;
      setIsMobileView(isMobile);
      if (!isMobile) {
        setShowChatWindow(true);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node)
      ) {
        setShowEmojis(false);
      }
    };

    if (showEmojis) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojis]);

  // Check if user is at bottom of messages
  const isAtBottom = () => {
    if (!messagesContainerRef.current) return true;
    const { scrollTop, scrollHeight, clientHeight } =
      messagesContainerRef.current;
    return scrollTop + clientHeight >= scrollHeight - 10;
  };

  // Scroll to bottom function
  const scrollToBottom = (smooth = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "end",
      });
      setShowNewMessageIndicator(false);
    }
  };

  // Handle scroll to detect if user is at bottom
  const handleScroll = () => {
    if (isAtBottom()) {
      setShowNewMessageIndicator(false);
    }
  };

  // Send message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedChat?.status === "closed")
      return toast.error("your Chat sesssion is Closed");
    if (!newMessage.trim() || !selectedChat) return;

    const wasAtBottom = isAtBottom();

    try {
      // ✅ Call sendMessage from your useAdminChat hook
      await sendMessage(newMessage);
      scrollToBottom();
      setNewMessage("");

      // Auto scroll if user was at bottom
      if (wasAtBottom) {
        setTimeout(() => scrollToBottom(), 100);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      // Optionally show toast or alert here
    }
  };

  // Filter chats based on search
  const filteredChats = chatList.filter(
    (chat) =>
      chat.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.userQuestion.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [chatSupportQueries.createChatSession.endpoint],
    mutationFn: createChatSession,
    onSuccess: () => {
      toast.success("Chat session created successfully");
      setOpen(false);
      setuserQuery("");
    },
  });

  const CreateSession = async () => {
    if (!user) return;
    await mutateAsync({
      userId: user?._id as string,
      userName: user?.name as string,
      userQuestion: userQuery,
    });
  };

  const handleChatSelect = (chat: AdminChatSession) => {
    if (chat.status === "pending")
      return toast.warning("your Chat sesssion is pending");

    setSelectedChat(chat);
    if (isMobileView) {
      setShowChatWindow(true);
    }
  };

  const handleBackToChats = () => {
    setShowChatWindow(false);
    setSelectedChat(null);
  };

  const addEmoji = (emoji: EmojiClickData) => {
    setNewMessage((prev) => prev + emoji.emoji);
  };

  function formatTimestamp(date: Date) {
    const now = new Date();
    const d = new Date(date);

    const isToday = d.toDateString() === now.toDateString();

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    const isYesterday = d.toDateString() === yesterday.toDateString();

    const options = { hour: "numeric", minute: "2-digit", hour12: true };

    if (isToday) {
      return `Today, ${d.toLocaleTimeString("en-US", options as any)}`;
    } else if (isYesterday) {
      return `Yesterday, ${d.toLocaleTimeString("en-US", options as any)}`;
    } else {
      return `${d.getDate()} ${d.toLocaleString("en-US", { month: "long" })}, ${d.toLocaleTimeString("en-US", options as any)}`;
    }
  }

  return (
    <div className="h-[calc(100vh-110px)] bg-gray-50 mx-auto max-w-[1280px] w-full border border-gray-200 rounded-xl">
      <div className="flex h-full">
        {/* Chat Inbox Sidebar - Fixed width 300px */}
        <div
          className={cn(
            "w-full sm:max-w-80 bg-white border-r border-gray-200 shadow-sm flex flex-col",
            isMobileView && showChatWindow && "hidden"
          )}
        >
          {/* Sidebar Header */}
          <div className="px-6 py-5 border-b border-gray-100 bg-white">
            <h1 className="text-xl font-bold text-gray-900 mb-4">
              Support Chats
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-gray-200 rounded-xl shadow-sm focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto w-full sm:max-w-80">
            <div className="p-2">
              {loadingChats ? (
                <LoadingSkeleton type="chatList" />
              ) : (
                filteredChats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => handleChatSelect(chat)}
                    className={cn(
                      "w-full px-4 py-4 mb-1 text-left rounded-xl transition-all duration-200 hover:bg-gray-50 group",
                      selectedChat?.id === chat.id &&
                        "bg-blue-50 hover:bg-blue-50 shadow-sm border border-blue-100"
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      {/* Avatar */}

                      <div className="relative">
                        <div className="bg-primary-70 size-10 rounded-full flex items-center justify-center">
                          <User color="white" />
                        </div>
                      </div>

                      {/* Chat Content */}
                      <div className="flex-1 min-w-0">
                        {/* Header Row */}
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 truncate text-sm">
                            {chat.userName}
                          </h3>
                          <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                            <span className="text-xs text-gray-500 font-medium">
                              {formatTimestamp(chat.createdAt.toDate())}
                            </span>
                            {/* {chat.unreadCount > 0 && (
                            <Badge className="bg-blue-500 hover:bg-blue-500 text-white text-xs min-w-[20px] h-5 rounded-full flex items-center justify-center px-1.5 font-medium shadow-sm">
                              {chat.unreadCount}
                            </Badge>
                          )} */}
                          </div>
                        </div>

                        {/* Message Preview */}
                        <p className="text-sm text-gray-600 truncate leading-relaxed">
                          {chat.userQuestion}
                        </p>
                        {chat.status === "pending" ? (
                          <Badge
                            variant={"default"}
                            className="bg-yellow-500 text-white"
                          >
                            Pending
                          </Badge>
                        ) : chat.status === "closed" ? (
                          <Badge
                            variant={"default"}
                            className="bg-red-500 text-white"
                          >
                            Closed
                          </Badge>
                        ) : (
                          <Badge
                            variant={"default"}
                            className="bg-green-500 text-white"
                          >
                            Active
                          </Badge>
                        )}
                      </div>
                    </div>
                  </button>
                ))
              )}
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button
                    variant={"outline"}
                    className="w-full my-3 sticky bottom-0"
                  >
                    {isPending ? (
                      <Loader className="animate-spin" />
                    ) : (
                      "Create New Session"
                    )}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="hidden">
                      Are you absolutely sure?
                    </DialogTitle>
                    <div className="space-y-2">
                      <Label>Let us know your query</Label>
                      <Input
                        value={userQuery}
                        onChange={(e) => setuserQuery(e.target.value)}
                      />
                    </div>
                  </DialogHeader>
                  <DialogFooter>
                    <Button
                      className="text-white"
                      variant={"primary"}
                      onClick={CreateSession}
                    >
                      {isPending ? (
                        <Loader className="animate-spin" />
                      ) : (
                        "Create New Session"
                      )}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        {/* Single Chat Window */}
        <div
          className={cn(
            "flex-1 flex flex-col bg-white relative",
            isMobileView && !showChatWindow && "hidden"
          )}
        >
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="flex items-start justify-between px-6 py-4 border-b border-gray-200 bg-white shadow-sm">
                <div className="flex items-center space-x-3">
                  {isMobileView && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleBackToChats}
                      className="mr-2 -ml-2"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                  )}

                  <div className="relative">
                    <div className="bg-primary-70 size-10 rounded-full flex items-center justify-center">
                      <User color="white" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      Support Team
                    </h3>
                  </div>
                </div>
              </div>

              {/* Messages Area - Scrollable */}
              <div
                ref={messagesContainerRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-gray-50"
                style={{ maxHeight: "calc(100vh - 140px)" }}
              >
                {loadingMessages ? (
                  <LoadingSkeleton type="messages" />
                ) : (
                  messages.map((message) => {
                    const isAdmin = message.senderType === "admin";

                    return (
                      <div
                        key={message.id}
                        className={cn(
                          "flex items-start space-x-3 max-w-[80%]",
                          !isAdmin
                            ? "ml-auto flex-row-reverse space-x-reverse"
                            : ""
                        )}
                      >
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback
                            className={cn(
                              "text-xs font-medium",
                              !isAdmin
                                ? "bg-blue-600 text-white"
                                : "bg-gray-200 text-gray-700"
                            )}
                          >
                            {isAdmin
                              ? "SA"
                              : message.senderName
                                  ?.split(" ")
                                  .map((n) => n[0])
                                  .join("")
                                  .slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>

                        <div
                          className={cn(
                            "flex flex-col",
                            !isAdmin ? "items-end" : "items-start"
                          )}
                        >
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-xs font-medium text-gray-600">
                              {isAdmin
                                ? "Dealdome Support "
                                : message.senderName}
                            </span>
                          </div>

                          <div
                            className={cn(
                              "rounded-lg px-4 py-2 max-w-full break-words",
                              !isAdmin
                                ? "bg-blue-600 text-white rounded-br-sm"
                                : "bg-white border border-gray-200 text-gray-900 rounded-bl-sm"
                            )}
                          >
                            <p className="text-sm leading-relaxed">
                              {message.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* New Message Indicator */}
              {showNewMessageIndicator && (
                <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-10">
                  <Button
                    onClick={() => scrollToBottom()}
                    className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-4 py-2 shadow-lg flex items-center space-x-2 text-sm font-medium animate-bounce"
                  >
                    <span>New message</span>
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Input Area - Fixed at bottom */}
              <div className="px-6 py-4 border-t border-gray-200 bg-white">
                <form onSubmit={handleSendMessage} className="flex space-x-3">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-xl border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 shadow-sm transition-all duration-200"
                  />
                  <div className="flex items-center space-x-2 relative">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-gray-600"
                      onClick={() => setShowEmojis(!showEmojis)}
                    >
                      <Smile className="h-4 w-4" />
                    </Button>

                    {showEmojis && (
                      <div
                        ref={emojiPickerRef}
                        className="absolute bottom-12 right-0 z-50"
                      >
                        <EmojiPicker onEmojiClick={addEmoji} />
                      </div>
                    )}

                    <Button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      size="icon"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
              <div className="text-center px-6">
                <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No conversation selected
                </h3>
                <p className="text-sm text-gray-500">
                  Choose a chat from the sidebar to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
