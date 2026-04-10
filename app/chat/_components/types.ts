export interface Message {
  id: string
  chatId: string
  senderId: string
  senderName: string
  content: string
  timestamp: Date
  isCurrentUser: boolean
}

export interface Chat {
  id: string
  adId?: string
  adTitle?: string
  participantName: string
  participantAvatar?: string
  lastMessage: string
  lastMessageTime: Date
  unreadCount: number
  type: "user" | "support"
}

export interface ChatModuleProps {
  type: "user" | "support"
  chats: Chat[]
  messages: Record<string, Message[]>
  selectedChatId: string | null
  onChatSelect: (chatId: string) => void
  onSendMessage: (chatId: string, message: string) => void
  onLoadMore?: (chatId: string, offset: number) => void
  isLoading?: boolean
  className?: string
}
