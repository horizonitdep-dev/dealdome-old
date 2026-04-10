/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from "@/firebase/firebase";
import { LiveAD } from "@/types/ad";
import { ChatParticipant, Message } from "@/types/chat";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from "@firebase/firestore";
import { SendNotification } from "./send-notification";
import { toast } from "sonner";

export const StartChat = async (
  participantDetails: ChatParticipant[],
  adDetails: LiveAD | null,
  sellerId: string,
  buyerId: string,
  accessToken: string,
  userImage: string
): Promise<{ isExistingChat: boolean; id: string }> => {
  const chatsRef = collection(db, "chats");
  if (!sellerId && !buyerId) return { isExistingChat: false, id: "" };

  const participants = participantDetails.map((p) => p.userId);

  // Query for existing chats with these participants and adId
  const q = query(
    chatsRef,
    where("participants", "array-contains-any", participants),
    ...(adDetails?._id && adDetails._id !== ""
      ? [where("ad._id", "==", adDetails._id)]
      : [])
  );

  const snapshot = await getDocs(q);

  const existingChatDoc = snapshot.docs.find((doc) => {
    const data = doc.data();
    const chatParticipants = data.participants as string[];
    const participantsMatch =
      JSON.stringify(chatParticipants.slice().sort()) ===
      JSON.stringify(participants.slice().sort());

    if (adDetails) {
      return participantsMatch && data.ad?._id === adDetails._id;
    }
    return participantsMatch && !data.ad;
  });

  if (existingChatDoc) {
    const chatId = existingChatDoc.id;

    // Check if this chat has any messages
    const messagesSnapshot = await getDocs(
      collection(db, `chats/${chatId}/messages`)
    );

    if (messagesSnapshot.empty) {

      await sendMessage(
        chatId,
        {
          chatId,
          sellerId,
          buyerId,
          senderId: buyerId,
          image: userImage,
          content: `Hi, I'm interested in your ${adDetails?.title} ad. Can we chat? `,
          type: "text",
          readBy: { [sellerId]: true },
          status: "sent",
        },
        accessToken,
        userImage
      );
    }

    return {
      isExistingChat: true,
      id: chatId,
    };
  }

  // No existing chat, create new
  const chatId = `chat_${adDetails?._id}_${buyerId}_${sellerId}`;
  const unreadCount: { [key: string]: number } = {};
  const typing: { [key: string]: boolean } = {};

  participants.forEach((participant) => {
    unreadCount[participant] = 0;
    typing[participant] = false;
  });

  const chatData = {
    id: chatId,
    chatType: adDetails ? "ad" : "direct",
    buyerId,
    sellerId,
    ad: adDetails,
    adId: adDetails?._id,
    participantDetails: participantDetails,
    participants: participants.slice().sort(),
    lastMessage: {
      content: "Start the conversation",
      createdAt: serverTimestamp(),
      type: "text",
    },
    unreadCount: unreadCount,
    typing: typing,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const chatRef = doc(chatsRef, chatId);
  await setDoc(chatRef, chatData);

  // Send default first message for new chat
  await sendMessage(
    chatId,
    {
      chatId,
      sellerId,
      buyerId,
      senderId: buyerId,
      content: `Hi, I'm interested in your ${adDetails?.title} ad. Can we chat? `,
      timeStamp: serverTimestamp(),
      image: userImage,
      type: "text",
      readBy: { [sellerId]: true },
      status: "sent",
    },
    accessToken,
    userImage
  );

  return {
    isExistingChat: false,
    id: chatId,
  };
};

export const sendMessage = async (
  chatId: string,
  message: Omit<Message, "id" | "createdAt" | "read">,
  accessToken: string,
  userImage: string
): Promise<void> => {
  const chatRef = doc(db, `chats/${chatId}`);

  await runTransaction(db, async (transaction) => {
    const chatDoc = await transaction.get(chatRef);
    const chatData = chatDoc.data();

    if (!chatData) {
      throw new Error("Chat document not found");
    }

    const messageRef = doc(collection(db, `chats/${chatId}/messages`));

    // ✅ Check online status before sending notification
    const presenceSnap = await getDoc(chatRef);
    const onlineStatus = presenceSnap.exists()
      ? presenceSnap.data()?.onlineStatus || {}
      : {};

    // Build the new message
    const newMessage: Message = {
      id: messageRef.id,
      ...message,
      createdAt: new Date(),
      image: userImage,
      timeStamp: new Date(),
      replyTo: message.replyTo || null,
    };

    const updates: { [key: string]: any } = {
      lastMessage: {
        senderId: message.senderId,
        content: message.content,
        image: userImage,
        createdAt: serverTimestamp(),
        type: message.type,
      },
      updatedAt: serverTimestamp(),
    };

    // 🔧 Loop through participants to send notifications if required
    for (const userId of chatData.participants) {
      if (userId === message.senderId) continue; // skip sender

      const isUserOnline = onlineStatus[userId] || false;
      // const isUserInChat = chatData.activeUsers?.includes(userId) || false; // adjust based on your schema

      if (isUserOnline) {
        if (userId === message.senderId) {
          toast.success(`You have a new Message`);
        }

        // your toast logic here
      } else {
        updates[`unreadCount.${userId}`] = increment(1);
        SendNotification(
          `You have a new Message`,
          message.content,
          accessToken,
          userId,
          `/chat?chatId=${chatId}`,
          {
            adId: chatData.adId,
            buyerId: chatData.buyerId,
            sellerId: chatData.sellerId,
            chatType: chatData.chatType,
            userType: chatData.ad.owner._id === userId ? "buyer" : "seller",
            adTitle: chatData.ad.title,
            buyerName: chatData.participantDetails?.[userId]?.name,
          }
        );
      }
    }

    // 🔥 Commit message and chat updates
    transaction.set(messageRef, newMessage);
    transaction.update(chatRef, updates);
  });
};
