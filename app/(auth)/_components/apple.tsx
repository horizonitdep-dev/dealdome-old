// components/auth/FirebaseAppleButton.tsx
"use client";

import { app } from "@/firebase/firebase";
import { cn } from "@/lib/utils";
import {
  getAdditionalUserInfo,
  getAuth,
  OAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/* ----------------------  Types & Interfaces  ----------------------*/
/* ------------------------------------------------------------------ */

/** Enhanced user data from Firebase Apple auth */
export interface FirebaseAppleUserData {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  emailVerified: boolean;

  // Apple-specific
  providerId?: string;
  idToken?: string;
  accessToken?: string;
}

interface FirebaseAppleButtonProps {
  // Callback functions
  onSuccess: (userData: FirebaseAppleUserData) => void | Promise<void>;
  onError?: (error: { code: string; message: string; email?: string }) => void;

  // Button customization
  buttonTheme?: "light" | "light_short" | "dark" | "dark_short";
  text?: string;
  showIcon?: boolean;

  // Additional props
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;

  // Custom render prop
  children?: React.ReactNode;
  render?: (props: {
    onClick: () => void;
    disabled: boolean;
    isLoading: boolean;
  }) => React.ReactNode;
}

/* ------------------------------------------------------------------ */
/* -------------------------  Component  -----------------------------*/
/* ------------------------------------------------------------------ */
const auth = getAuth(app);

export function FirebaseAppleButton({
  onSuccess,
  onError,
  buttonTheme = "dark",
  text = "Sign in with Apple",
  showIcon = true,
  className,
  style,
  disabled = false,
  children,
  render,
}: FirebaseAppleButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  /* -------------  Handle Apple login using Firebase  ------------- */
  const handleAppleLogin = async () => {
    if (isLoading || disabled) return;
    setIsLoading(true);

    try {
      const provider = new OAuthProvider("apple.com");
      provider.addScope("email");
      provider.addScope("name");

      const result = await signInWithPopup(auth, provider);
      const credential = OAuthProvider.credentialFromResult(result);
      const additionalInfo = getAdditionalUserInfo(result);

      let displayName = result.user.displayName;

      // If new user and we have an idToken, try decoding it for name info
      if (!displayName && additionalInfo?.isNewUser && credential?.idToken) {
        const payload = JSON.parse(
          atob(credential.idToken.split(".")[1]) // decode JWT payload
        );
        if (payload?.name?.firstName || payload?.name?.lastName) {
          displayName =
            `${payload.name.firstName ?? ""} ${payload.name.lastName ?? ""}`.trim();
        }
      }

      const userData: FirebaseAppleUserData = {
        uid: result.user.uid,
        displayName: displayName ?? "No Name",
        email: result.user.email,
        photoURL: result.user.photoURL,
        emailVerified: result.user.emailVerified,
        providerId: provider.providerId,
        idToken: credential?.idToken ?? undefined,
        accessToken: credential?.accessToken ?? undefined,
      };

      await onSuccess(userData);
    } catch (error) {
      console.error("Apple Login Error:", error);
      onError?.(error as { code: string; message: string; email?: string });
    } finally {
      setIsLoading(false);
    }
  };

  /* -------------  Button styles  ------------- */
  const getButtonStyle = () => {
    const baseStyle: React.CSSProperties = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "8px 16px",
      borderRadius: "6px",
      border: "none",
      fontSize: "14px",
      fontWeight: "bold",
      cursor: disabled || isLoading ? "not-allowed" : "pointer",
      opacity: disabled ? 0.6 : 1,
      textDecoration: "none",
      gap: "8px",
      transition: "all 0.2s ease",
      ...style,
    };

    switch (buttonTheme) {
      case "dark":
      case "dark_short":
        return {
          ...baseStyle,
          backgroundColor: "#000000",
          color: "#ffffff",
        };
      case "light":
      case "light_short":
      default:
        return {
          ...baseStyle,
          backgroundColor: "#ffffff",
          color: "#000000",
          border: "1px solid #000000",
        };
    }
  };

  const getButtonText = () => {
    if (isLoading) return "Connecting...";
    switch (buttonTheme) {
      case "light_short":
      case "dark_short":
        return "";
      default:
        return text;
    }
  };

  const AppleIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M16.365 1.43c0 1.14-.416 2.127-1.248 2.955-.903.894-1.96 1.414-3.134 1.333-.056-1.09.432-2.15 1.246-2.98.89-.894 2.203-1.497 3.136-1.308zM20.8 17.39c-.424.973-.928 1.876-1.513 2.707-.786 1.12-1.444 1.895-1.984 2.325-.792.645-1.642.974-2.553.986-.651 0-1.436-.187-2.356-.56-.923-.373-1.772-.56-2.548-.56-.816 0-1.686.187-2.61.56-.925.373-1.668.57-2.226.594-.875.037-1.742-.308-2.6-1.034-.566-.465-1.25-1.265-2.05-2.4-.878-1.26-1.6-2.73-2.167-4.408C-1.022 10.36-.27 6.805 1.723 4.214c1.085-1.447 2.402-2.17 3.954-2.17.772 0 1.78.2 3.02.598 1.236.4 2.03.6 2.38.6.275 0 .99-.237 2.146-.71 1.15-.473 2.124-.667 2.916-.583 2.158.176 3.782 1.03 4.875 2.563-1.936 1.17-2.897 2.79-2.884 4.86.012 1.623.61 2.97 1.79 4.042.532.51 1.127.904 1.78 1.178-.142.42-.29.83-.44 1.23z" />
    </svg>
  );

  /* -------------  Custom render prop  ------------- */
  if (render) {
    return (
      <div className={cn(className, "w-full")}>
        {render({
          onClick: handleAppleLogin,
          disabled: disabled || isLoading,
          isLoading,
        })}
      </div>
    );
  }

  /* -------------  Custom children  ------------- */
  if (children) {
    return (
      <div
        className={className}
        style={{
          ...style,
          cursor: disabled || isLoading ? "not-allowed" : "pointer",
        }}
        onClick={handleAppleLogin}
      >
        {children}
      </div>
    );
  }

  /* -------------  Default button  ------------- */
  return (
    <button
      className={className}
      style={getButtonStyle()}
      onClick={handleAppleLogin}
      disabled={disabled || isLoading}
      type="button"
    >
      {showIcon && <AppleIcon />}
      {getButtonText()}
    </button>
  );
}
