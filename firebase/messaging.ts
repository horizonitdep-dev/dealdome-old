"use client";

import {
  getMessaging,
  getToken,
  onMessage,
  Messaging,
} from "firebase/messaging";
import { app } from "./firebase";

let messaging: Messaging | null = null;

// Initialize messaging only in the browser
if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  messaging = getMessaging(app);
}

/**
 * Request Notification Permission & Get Token
 */
export const requestNotificationPermission = async (): Promise<
  string | null
> => {
  if (!messaging) {
    console.warn(
      "Messaging is not initialized (SSR or unsupported environment)."
    );
    return null;
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    console.warn("Notification permission denied");
    return null;
  }

  try {
    const token = await getToken(messaging, {
      vapidKey: process.env.NEXT_PUBLIC_VAPID_KEY, // Ensure this is set in .env.local
    });
    return token;
  } catch (error) {
    console.error("Error fetching FCM token:", error);
    return null;
  }
};

/**
 * Listen for foreground messages
 */
export const onMessageListener = () =>
  new Promise((resolve) => {
    if (!messaging) {
      console.warn(
        "Messaging is not initialized (SSR or unsupported environment)."
      );
      resolve(null);
      return;
    }

    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });

export default messaging;
