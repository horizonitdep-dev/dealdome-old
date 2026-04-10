/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useCallback, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  setDoc,
  serverTimestamp,
  updateDoc,
  writeBatch,
  getDocs,
} from "firebase/firestore";
import { db } from "@/firebase/firebase";
import { useUserSessionStore } from "@/store/user-session";

interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  read: boolean;
  createdAt: Date;
  type: "text" | "image" | "offer";
  metadata?: Record<string, any>;
}

interface Chat {
  id: string;
  listingId: string;
  participants: Record<string, boolean>;
  lastMessage: string;
  lastMessageAt: Date;
}

export function useChat() {
  const { user } = useUserSessionStore((s) => s);

  const userId = user?._id;
  const [isSending, setIsSending] = useState(false);

  // Get all chats for current user
  const getUserChats = useCallback(
    (callback: (chats: Chat[]) => void) => {
      if (!userId) return;

      const q = query(
        collection(db, "chats"),
        where(`participants.${userId}`, "==", true),
        orderBy("lastMessageAt", "desc")
      );

      return onSnapshot(q, (snapshot) => {
        const chats = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          lastMessageAt: doc.data().lastMessageAt?.toDate(),
        })) as Chat[];
        callback(chats);
      });
    },
    [userId]
  );

  // Get messages for a specific chat
  const getChatMessages = useCallback(
    (chatId: string, callback: (messages: ChatMessage[]) => void) => {
      if (!chatId) return;

      const q = query(
        collection(db, "chats", chatId, "messages"),
        orderBy("createdAt", "asc")
      );

      return onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
        })) as ChatMessage[];
        callback(messages);
      });
    },
    []
  );

  // Start or find existing chat
  const startChat = useCallback(
    async (listingId: string, sellerId: string) => {
      if (!userId) return null;

      // Generate unique chat ID based on participants
      const participants = [userId, sellerId].sort();
      const chatId = `${listingId}_${participants.join("_")}`;

      const chatRef = doc(db, "chats", chatId);

      await setDoc(
        chatRef,
        {
          listingId,
          participants: {
            [userId]: true,
            [sellerId]: true,
          },
          lastMessage: "Chat started",
          lastMessageAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      return chatId;
    },
    [userId]
  );

  // Send message to chat
  const sendMessage = useCallback(
    async (
      chatId: string,
      content: string,
      type: "text" | "image" | "offer" = "text",
      metadata?: any
    ) => {
      if (!userId) return;

      setIsSending(true);
      // Add message to subcollection
      const messagesRef = collection(db, "chats", chatId, "messages");
      await setDoc(doc(messagesRef), {
        senderId: userId,
        content,
        type,
        metadata,
        read: false,
        createdAt: serverTimestamp(),
      });

      // Update chat metadata
      const chatRef = doc(db, "chats", chatId);
      await updateDoc(chatRef, {
        lastMessage: content,
        lastMessageAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setIsSending(false);
    },
    [userId]
  );

  // Mark messages as read
  const markMessagesAsRead = useCallback(
    async (chatId: string, userId: string) => {
      if (!chatId || !userId) return;

      try {
        // 1. Get all unread messages for this user in this chat
        const messagesRef = collection(db, `chats/${chatId}/messages`);
        const q = query(
          messagesRef,
          where(`readBy.${userId}`, "!=", true),
          where("senderId", "!=", userId) // Only mark messages from others as read
        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) {
          return;
        }

        // 2. Update all messages in a batch
        const batch = writeBatch(db);

        snapshot.forEach((doc) => {
          batch.update(doc.ref, {
            [`readBy.${userId}`]: true,
          });
        });

        // 3. Reset unread count in the chat document
        const chatRef = doc(db, "chats", chatId);
        batch.update(chatRef, {
          [`unreadCount.${userId}`]: 0,
        });

        await batch.commit();
      } catch (error) {
        console.error("❌ Error marking chat as read:", error);
      }
    },
    [db]
  );

  return {
    getUserChats,
    isSending,
    getChatMessages,
    startChat,
    sendMessage,
    markMessagesAsRead,
  };
}
