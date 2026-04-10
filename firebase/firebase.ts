import { getApp, getApps, initializeApp } from "firebase/app";
import { isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInWithCustomToken, signOut } from "firebase/auth";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

const messaging = async () => {
  const supported = await isSupported();
  return supported ? getMessaging(app) : null;
};

const fetchToken = async () => {
  try {
    const fcmMessaging = await messaging();
    if (fcmMessaging) {
      const token = await getToken(fcmMessaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_FCM_VAPID_KEY,
      });
      return token;
    }
    return null;
  } catch (err) {
    console.error("An error occurred while fetching the token:", err);
    return null;
  }
};

function syncFirebaseAuth(sessionToken: string) {
  signInWithCustomToken(auth, sessionToken)
    .then((userCredential) => {
      // Signed in
      return userCredential;
      // ...
    })
    .catch((error) => {
      const errorCode = error.code;
      console.log("errorCode: ", errorCode);
      const errorMessage = error.message;
      console.log("errorMessage: ", errorMessage);
      // ...
    });
}
async function signOutFirebaseAuth() {
  const response = await signOut(auth);
  return response;
}

// Initialize Analytics only in the browser
// let analytics;
// if (typeof window !== "undefined") {
//   isSupported().then((supported) => {
//     if (supported) {
//       analytics = getAnalytics(app);
//     }
//   });
// }

export {
  app,
  db,
  auth,
  messaging,
  // analytics,
  signOutFirebaseAuth,
  syncFirebaseAuth,
  fetchToken,
};
