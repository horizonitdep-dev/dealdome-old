"use client";

import { useChatService } from "@/contexts/chat-provider";
import { Chat } from "@/types/chat";
import { useState, useEffect } from "react";
import { ChatSidebar } from "./_components/chat-sidebar";
import { ChatWindow } from "./_components/chat-window";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUserSessionStore } from "@/store/user-session";

export default function ChatPage() {
  const searchParam = useSearchParams();
  const chatId = searchParam.get("chatId");
  const { subscribeToChats } = useChatService();
  const [selectedChatId, setSelectedChatId] = useState<string | null>(chatId);
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const { user } = useUserSessionStore((s) => s);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToChats(user?._id, (updatedChats) => {
      setChats(updatedChats);

      // Update selected chat if it exists in the updated chats
      if (selectedChatId) {
        const chat = updatedChats.find((c) => c.id === selectedChatId);
        setSelectedChat(chat || null);
      }
    });

    return unsubscribe;
  }, [subscribeToChats, user, selectedChatId]);

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId);
    const chat = chats.find((c) => c.id === chatId);
    setSelectedChat(chat || null);
  };

  return (
    <div className="flex h-[calc(100vh-110px)] bg-gray-100">
      {/* Sidebar */}
      <div
        className={cn(
          "w-80 flex-shrink-0",
          !selectedChat ? "block md:block" : "hidden md:block",
          !selectedChat && "w-full md:w-80"
        )}
      >
        <ChatSidebar
          selectedChatId={selectedChatId}
          onChatSelect={handleChatSelect}
        />
      </div>

      {/* Main Chat Area */}
      <div className={cn("flex-1 flex flex-col")}>
        {selectedChat ? (
          <ChatWindow
            onGoBack={() => {
              setSelectedChat(null);
              setSelectedChatId(null);
            }}
            chatId={selectedChat.id}
            chat={selectedChat}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Welcome to Chat
              </h2>
              <p className="text-gray-600 max-w-md">
                Select a conversation from the sidebar to start messaging, or
                create a new chat to get started.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
