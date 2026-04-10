import { useEffect, useState, useCallback } from "react";
import {
  collection,
  getFirestore,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  setDoc,
  doc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { app } from "@/firebase/firebase";

export type AdminChatSession = {
  id: string;
  userId: string;
  status: "pending" | "active" | "closed";
  userName: string;
  userQuestion: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type AdminChatMessage = {
  id: string;
  sessionId: string;
  senderName: string;
  senderId: string;
  senderType: "user" | "admin";
  text: string;
  createdAt: Timestamp;
};

export const useAdminChat = (
  user: { _id: string; firstName?: string } | undefined,
  sessionId: string | undefined
) => {
  const [chatList, setChatList] = useState<AdminChatSession[]>([]);
  const [messages, setMessages] = useState<AdminChatMessage[]>([]);
  const [loadingChats, setLoadingChats] = useState<boolean>(false);
  const [loadingMessages, setLoadingMessages] = useState<boolean>(false);

  const db = getFirestore(app);

  // ✅ Get chat sessions
  useEffect(() => {
    if (!user?._id) return;

    setLoadingChats(true);

    const sessionsRef = collection(db, "adminChatSessions");
    const q = query(sessionsRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const allChats: AdminChatSession[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<AdminChatSession, "id">),
        }));

        const filteredChats = allChats.filter(
          (chat) => chat.userId === user._id
        );

        setChatList(filteredChats);
        setLoadingChats(false);
      },
      (error) => {
        console.error("Firestore error:", error);
        setChatList([]);
        setLoadingChats(false);
      }
    );

    return () => unsubscribe();
  }, [user?._id]);

  // ✅ Get messages for the session
  useEffect(() => {
    if (!sessionId) return;
    setLoadingMessages(true);

    const messagesRef = collection(db, "adminChats", sessionId, "messages");
    const q = query(messagesRef, orderBy("timeStamp", "asc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetched: AdminChatMessage[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<AdminChatMessage, "id">),
        }));

        setMessages(fetched);
        setLoadingMessages(false);
      },
      (error) => {
        console.error("Firestore error:", error);
        setMessages([]);
        setLoadingMessages(false);
      }
    );

    return () => unsubscribe();
  }, [sessionId]);

  // ✅ Send message function
  const sendMessage = useCallback(
    async (msgText: string) => {
      if (!sessionId || !user?._id) return;

      try {
        const messagesRef = collection(db, "adminChats", sessionId, "messages");
        await addDoc(messagesRef, {
          sessionId: sessionId,
          text: msgText, // ✅ matches interface
          senderType: "user", // ✅ matches interface
          senderId: user._id, // keep for internal linking if needed
          senderName: user.firstName, // ✅ matches interface
          timeStamp: serverTimestamp(), // ✅ matches interface
        });

        // Create or update session
        const sessionRef = doc(db, "adminChats", sessionId);
        await setDoc(
          sessionRef,
          {
            userId: user._id,
            userName: user.firstName || "User",
            userQuestion: msgText,
            status: "active",
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch (error) {
        console.error("Error sending message:", error);
        throw error;
      }
    },
    [sessionId, user?._id]
  );

  return {
    chatList,
    loadingChats,
    messages,
    loadingMessages,
    sendMessage,
  };
};
