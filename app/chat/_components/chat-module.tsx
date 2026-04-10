"use client"

import { ChatList } from "./ChatList"
import { ChatWindow } from "./ChatWindow"
import type { ChatModuleProps } from "./types"
import { cn } from "@/lib/utils"

/**
 * ChatModule – orchestrates ChatList (left pane) and ChatWindow (right pane).
 * Works for both user-to-user (grouped by ad) and user-to-support (single thread) modes.
 */
export function ChatModule({
  type,
  chats,
  messages,
  selectedChatId,
  onChatSelect,
  onSendMessage,
  onLoadMore,
  isLoading = false,
  className,
}: ChatModuleProps) {
  return (
    <div className={cn("flex h-[600px] bg-white", className)}>
      {/* Chat list */}
      <div className="w-full sm:w-1/3 border-r border-gray-200">
        <ChatList
          chats={chats}
          selectedChatId={selectedChatId}
          onChatSelect={onChatSelect}
          isLoading={isLoading}
          type={type}
        />
      </div>

      {/* Chat window */}
      <div className="flex-1 hidden sm:block">
        {selectedChatId ? (
          <ChatWindow
            chatId={selectedChatId}
            messages={messages[selectedChatId] || []}
            onSendMessage={onSendMessage}
            onLoadMore={onLoadMore}
            isLoading={isLoading}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <p className="text-lg font-medium">Select a chat to start messaging</p>
              <p className="text-sm text-gray-400 mt-1">
                {type === "user" ? "Choose from your product conversations" : "Continue your support conversation"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
