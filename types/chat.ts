// @/types/chat.ts

import { FieldValue } from "@firebase/firestore";
import { LiveAD } from "./ad";

export interface AdDetails {
  id: string;
  image: string;
  name: string;
  description: string;
  price: number;
  discount?: number;
  seller: ChatParticipant & {
    connectionTypes: string[];
    createdAt: Date;
    email: string;
    phoneNo: string;
    userId: string;
    profileImage: string;
    name: string;
  };
  stockQuantity?: number;
}

export interface ChatParticipant {
  userId: string;
  image: string | null;
  name: string;
  type: "buyer" | "seller";
  lastSeen?: Date | FirebaseTimestamp;
  status?: string;
}

export interface LastMessage {
  senderId: string;
  content: string;
  createdAt: Date | FirebaseTimestamp;
  type: "text" | "image" | "system";
}

export type UserStatusMap<T> = {
  [userId: string]: T;
};

export interface Chat {
  id: string;
  chatType: "direct" | "ad";
  buyerId: string;
  sellerId: string;
  senderId: string;
  ad?: LiveAD; // renamed from adDetails if Firestore field is `ad`
  adId?: string; // for direct access to ad ID
  participantDetails: ChatParticipant[];
  participants: string[];
  lastMessage: LastMessage;
  unreadCount: UserStatusMap<number>;
  typing: UserStatusMap<boolean>;
  createdAt: Date | FirebaseTimestamp;
  updatedAt: Date | FirebaseTimestamp;
}

export interface Message {
  id?: string;
  chatId: string; // Required field
  sellerId: string;
  buyerId: string;
  senderId: string;
  content: string;
  type: "text" | "image" | "system";
  createdAt: Date | FieldValue;
  image?: string | null;
  timeStamp?: Date | FieldValue;
  readBy: { [userId: string]: boolean }; // Map format
  status: "sent" | "delivered" | "read";
  reactions?: { [userId: string]: string };
  deleted?: boolean;
  replyTo?: string | null;
  participants?: ChatParticipant[];
}
// Firebase utility type
interface FirebaseTimestamp {
  toDate(): Date;
  seconds: number;
  nanoseconds: number;
}
