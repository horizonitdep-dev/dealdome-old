/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, {
  createContext,
  useContext,
  useCallback,
  ReactNode,
} from "react";
import {
  getFirestore,
  collection,
  query,
  onSnapshot,
  doc,
  updateDoc,
  orderBy,
  getDocs,
  serverTimestamp,
  writeBatch,
  DocumentSnapshot,
  limit,
  startAfter,
  setDoc,
  getDoc,
  deleteDoc,
} from "firebase/firestore";
import { getAuth, User } from "firebase/auth";
import { Chat, Message } from "@/types/chat";
import { getMessaging, getToken, isSupported } from "firebase/messaging";
import { app } from "@/firebase/firebase";

// Types for the context
interface ChatServiceContextType {
  getFCMToken: () => Promise<string>;

  updateUserPresence: (chatId: string, isInChat: boolean) => Promise<void>;
  markChatAsRead: (chatId: string, userId: string) => Promise<void>;
  subscribeToChats: (
    userId: string,
    callback: (chats: Chat[]) => void
  ) => () => void;
  subscribeToMessages: (
    chatId: string,
    callback: (messages: Message[]) => void
  ) => () => void;
  setUserOnline: (userId: string, chatId: string) => Promise<void>;
  setUserOffline: (userId: string, chatId: string) => Promise<void>;
  setTypingStatus: (
    chatId: string,
    userId: string,
    isTyping: boolean
  ) => Promise<void>;
  loadMoreMessages: (
    chatId: string,
    lastVisible: DocumentSnapshot | null
  ) => Promise<{ messages: Message[]; lastVisible: DocumentSnapshot | null }>;
  subscribeToTyping: (
    chatId: string,
    callback: (typingUsers: string[]) => void
  ) => () => void;
  getCurrentUser: () => User | null;
  DeleteChat: (chatId: string) => Promise<void>;
  getUserStatus: (userId: string, chatId: string) => Promise<boolean>;
}

// Create the context
const ChatServiceContext = createContext<ChatServiceContextType | null>(null);

// Custom hook to use the chat service
export const useChatService = (): ChatServiceContextType => {
  const context = useContext(ChatServiceContext);
  if (!context) {
    throw new Error("useChatService must be used within a ChatServiceProvider");
  }
  return context;
};

// Provider component
interface ChatServiceProviderProps {
  children: ReactNode;
}

export const ChatServiceProvider: React.FC<ChatServiceProviderProps> = ({
  children,
}) => {
  const db = getFirestore(app);
  const auth = getAuth(app);

  const getFCMToken = useCallback(async (): Promise<string> => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
      throw new Error("FCM not supported in this environment");
    }

    const supported = await isSupported();
    if (!supported) {
      throw new Error("Firebase Messaging not supported on this device");
    }

    const messaging = getMessaging(app);

    return await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!,
    });
  }, []);

  const updateUserPresence = useCallback(
    async (chatId: string, isInChat: boolean): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !chatId) return;

      const presenceRef = doc(db, "chatPresence", `${chatId}_${user.uid}`);

      if (isInChat) {
        await setDoc(
          presenceRef,
          {
            userId: user.uid,
            chatId: chatId,
            status: "online",
            lastSeen: serverTimestamp(),
          },
          { merge: true }
        );
      } else {
        const docSnap = await getDoc(presenceRef);
        if (docSnap.exists()) {
          await updateDoc(presenceRef, {
            status: "offline",
            lastSeen: serverTimestamp(),
          });
        } else {
          await setDoc(
            presenceRef,
            {
              userId: user.uid,
              chatId: chatId,
              status: "offline",
              lastSeen: serverTimestamp(),
            },
            { merge: true }
          );
        }
      }
    },
    [db, auth]
  );

  const markChatAsRead = useCallback(
    async (chatId: string, userId: string): Promise<void> => {
      if (!chatId || !userId) return;

      const messagesRef = collection(db, `chats/${chatId}/messages`);
      const chatRef = doc(db, `chats/${chatId}`);

      try {
        // Get all messages (Firestore does not support != alone)
        const allMessagesSnapshot = await getDocs(messagesRef);
        if (allMessagesSnapshot.empty) return;

        const batch = writeBatch(db);
        let updatedCount = 0;

        allMessagesSnapshot.forEach((doc) => {
          const message = doc.data();
          const readByUser = message.readBy?.[userId];

          if (message.senderId !== userId && readByUser !== true) {
            batch.update(doc.ref, {
              [`readBy.${userId}`]: true,
            });
            updatedCount++;
          }
        });

        if (updatedCount >= 490) {
          console.warn("Too many unread messages, skipping some");
          return;
        }

        if (updatedCount > 0) {
          batch.update(chatRef, {
            [`unreadCount.${userId}`]: 0,
          });
          await batch.commit();
        }
      } catch (error) {
        console.error("Error marking chat as read:", error);
        throw error;
      }
    },
    [db]
  );

  const subscribeToChats = useCallback(
    (userId: string, callback: (chats: Chat[]) => void): (() => void) => {
      const chatsRef = collection(db, "chats");

      const q = query(chatsRef);

      return onSnapshot(q, (snapshot) => {
        const chats = snapshot.docs
          .filter((doc) => {
            const data = doc.data();
            return data.participants?.includes(userId);
          })
          .map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              sellerId: data.sellerId,
              buyerId: data.buyerId,
              chatType: data.chatType,
              ad: data.ad, // adjust as needed
              participants: data.participants,
              participantDetails: data.participantDetails,
              lastMessage: {
                ...data.lastMessage,
                createdAt: data.lastMessage.timestamp?.toDate(),
              },
              unreadCount: data.unreadCount,
              typing: data.typing,
              createdAt: data.createdAt?.toDate(),
              updatedAt: data.updatedAt?.toDate(),
            } as Chat;
          });

        callback(chats);
      });
    },
    [db]
  );

  const subscribeToMessages = useCallback(
    (chatId: string, callback: (messages: Message[]) => void): (() => void) => {
      const messagesRef = collection(db, `chats/${chatId}/messages`);
      const q = query(messagesRef, orderBy("createdAt", "asc"));

      return onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...(data as Omit<Message, "id">),
            createdAt: data.createdAt?.toDate(),
          };
        });
        callback(messages);
      });
    },
    [db]
  );

  const setUserOnline = useCallback(
    async (userId: string, chatId: string): Promise<void> => {
      if (!userId) return;
      try {
        const presenceRef = doc(db, "chats", chatId);
        await setDoc(
          presenceRef,
          {
            onlineStatus: {
              [userId]: true,
            },
          },
          { merge: true }
        );
      } catch (error) {
        console.error("Error setting user online:", error);
      }
    },
    [db]
  );

  const setUserOffline = useCallback(
    async (userId: string, chatId: string): Promise<void> => {
      if (!userId) return;
      try {
        const presenceRef = doc(db, "chats", chatId);
        await setDoc(
          presenceRef,
          {
            onlineStatus: {
              [userId]: false,
            },
          },
          { merge: true }
        );
      } catch (error) {
        console.error("Error setting user online:", error);
      }
    },
    [db]
  );

  const getUserStatus = useCallback(
    async (userId: string, chatId: string): Promise<boolean> => {
      if (!userId) return false;
      try {
        const presenceRef = doc(db, "chats", chatId);
        const presenceSnapshot = await getDoc(presenceRef);
        const data = presenceSnapshot.data()?.onlineStatus || {};
        return data[userId] || false;
      } catch (error) {
        console.error("Error getting user status:", error);
        return false;
      }
    },
    []
  );

  const setTypingStatus = useCallback(
    async (
      chatId: string,
      userId: string,
      isTyping: boolean
    ): Promise<void> => {
      if (!chatId || !userId) return;
      try {
        const chatRef = doc(db, `chats/${chatId}`);
        await updateDoc(chatRef, {
          typing: { [userId]: isTyping },
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        console.error("Error setting typing status:", error);
      }
    },
    [db]
  );

  const loadMoreMessages = useCallback(
    async (
      chatId: string,
      lastVisible: DocumentSnapshot | null
    ): Promise<{
      messages: Message[];
      lastVisible: DocumentSnapshot | null;
    }> => {
      if (!chatId) return { messages: [], lastVisible: null };

      const messagesRef = collection(db, `chats/${chatId}/messages`);
      let q = query(messagesRef, orderBy("timestamp", "desc"), limit(15));

      if (lastVisible) {
        q = query(q, startAfter(lastVisible));
      }

      const snapshot = await getDocs(q);
      const newMessages = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...(data as Omit<Message, "id">),
          createdAt: data.timestamp?.toDate(),
        };
      });

      return {
        messages: newMessages.reverse(),
        lastVisible: snapshot.docs[snapshot.docs.length - 1] || null,
      };
    },
    [db]
  );

  const subscribeToTyping = useCallback(
    (
      chatId: string,
      callback: (typingUsers: string[]) => void
    ): (() => void) => {
      if (!chatId) return () => {};

      const chatRef = doc(db, `chats/${chatId}`);
      return onSnapshot(chatRef, (docSnap) => {
        const typing = docSnap.data()?.typing || {};
        const typingUsers = Object.entries(typing)
          .filter(([, isTyping]) => isTyping)
          .map(([userId]) => userId);
        callback(typingUsers);
      });
    },
    [db]
  );

  const getCurrentUser = useCallback((): User | null => {
    return auth.currentUser;
  }, [auth]);

  const DeleteChat = useCallback(
    async (chatId: string): Promise<void> => {
      if (!chatId) return;
      try {
        const chatRef = doc(db, `chats/${chatId}`);
        await deleteDoc(chatRef);
      } catch (error) {
        console.error("Error deleting chat:", error);
      }
    },
    [db]
  );

  const contextValue: ChatServiceContextType = {
    getFCMToken,
    updateUserPresence,
    markChatAsRead,
    subscribeToChats,
    subscribeToMessages,
    setUserOnline,
    setUserOffline,
    setTypingStatus,
    loadMoreMessages,
    subscribeToTyping,
    getCurrentUser,
    getUserStatus,
    DeleteChat,
  };

  return (
    <ChatServiceContext.Provider value={contextValue}>
      {children}
    </ChatServiceContext.Provider>
  );
};

// Usage example in your app:
/*
// In your App.tsx or root component:
import { ChatServiceProvider } from './path/to/ChatServiceProvider';

function App() {
  return (
    <ChatServiceProvider>
      <YourAppComponents />
    </ChatServiceProvider>
  );
}

// In any component where you need chat functionality:
import { useChatService } from './path/to/ChatServiceProvider';

function ChatComponent() {
  const { 
    sendMessage, 
    subscribeToMessages, 
    markChatAsRead,
    // ... other methods
  } = useChatService();

  // Use the methods as needed
  const handleSendMessage = async (chatId: string, message: any) => {
    await sendMessage(chatId, message);
  };

  // ... rest of your component
}
*/
