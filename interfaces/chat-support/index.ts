import { Timestamp } from "firebase/firestore";

export interface AdminChatSession {
  id: string;
  userId: string;
  adminId?: string;
  status: "pending" | "active" | "closed";
  createdAt: Timestamp | createdAt;
  updatedAt: Timestamp | createdAt;
  lastMessage?: string;
  unreadCount?: number;
  userName?: string;
  userAvatar?: string;
  userQuestion?: string;
}

export interface createdAt {
  _seconds: number;
  _nanoseconds: number;
}
export interface AdminChatMessage {
  id: string;
  sessionId: string;
  senderId: string;
  text: string;
  senderName?: string;
  timestamp: Timestamp | createdAt;
  senderType: "user" | "admin";
}

export interface CreateChatSessionDto {
  userId: string;
  userQuestion: string;
  userName: string;
}

export interface AcceptChatSessionDto {
  sessionId: string;
  adminId: string;
}

export interface CloseChatSessionDto {
  sessionId: string;
}

export interface SendChatMessageDto {
  sessionId: string;
  senderId: string;
  message: string;
  senderType: "user" | "admin";
}

export interface AdminChatSessionResponse {
  success: boolean;
  data: AdminChatSession;
}

export interface AdminChatSessionsResponse {
  success: boolean;
  data: AdminChatSession[];
}

export interface AdminChatMessagesResponse {
  success: boolean;
  data: AdminChatMessage[];
}
