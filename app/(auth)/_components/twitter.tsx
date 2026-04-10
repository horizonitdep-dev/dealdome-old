// components/auth/FirebaseTwitterButton.tsx
"use client";

import { app } from "@/firebase/firebase";
import { getAuth, signInWithPopup, TwitterAuthProvider } from "firebase/auth";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/* ----------------------  Types & Interfaces  ----------------------*/
/* ------------------------------------------------------------------ */

/** Enhanced user data from Firebase Twitter auth */
export interface FirebaseTwitterUserData {
  // Firebase user data
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  emailVerified: boolean;

  // Twitter-specific data
  username?: string;
  accessToken?: string;
  secret?: string;

  // Additional Twitter profile data
  additionalUserInfo?: {
    isNewUser: boolean;
    profile?: {
      id_str: string;
      screen_name: string;
      name: string;
      description?: string;
      followers_count?: number;
      friends_count?: number;
      verified?: boolean;
      location?: string;
      profile_image_url_https?: string;
    };
    providerId: string;
    username: string;
  };
}

interface FirebaseTwitterButtonProps {
  // Callback functions
  onSuccess: (userData: FirebaseTwitterUserData) => void | Promise<void>;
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

export function FirebaseTwitterButton({
  onSuccess,
  onError,
  buttonTheme = "dark",
  text = "Sign in with X",
  showIcon = true,
  className,
  style,
  disabled = false,
  children,
  render,
}: FirebaseTwitterButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  /* -------------  Handle Twitter login using Firebase  ------------- */
  const handleTwitterLogin = async () => {
    if (isLoading || disabled) return;

    setIsLoading(true);

    try {
      const provider = new TwitterAuthProvider();
      // Add required scopes for Twitter

      const result = await signInWithPopup(auth, provider);

      // Call success callback
      await onSuccess(result.user as FirebaseTwitterUserData);
    } catch (error) {
      console.error("Twitter Login Error:", error);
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
        return "X";
      default:
        return text;
    }
  };

  const TwitterIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.80l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );

  /* -------------  Custom render prop  ------------- */
  if (render) {
    return (
      <div className={className}>
        {render({
          onClick: handleTwitterLogin,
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
        onClick={handleTwitterLogin}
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
      onClick={handleTwitterLogin}
      disabled={disabled || isLoading}
      type="button"
    >
      {showIcon && <TwitterIcon />}
      {getButtonText()}
    </button>
  );
}
