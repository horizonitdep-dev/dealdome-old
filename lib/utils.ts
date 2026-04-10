/* eslint-disable @typescript-eslint/no-explicit-any */
import { Timestamp } from "@firebase/firestore";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(timestamp: string): string {
  if (!timestamp) return "";
  const date = new Date(timestamp);

  // Options for formatting the date and time
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    // hour: "2-digit",
    // minute: "2-digit",
    // second: "2-digit",
    // timeZoneName: "short",
  };

  // Format the date and time
  return new Intl.DateTimeFormat("en-US", options).format(date);
}

export function generatePassword() {
  const chars = [
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ", // Uppercase
    "abcdefghijklmnopqrstuvwxyz", // Lowercase
    "0123456789", // Numbers
    "!@#$%^&*()-_=+[]{};:,.<>?/", // Special characters
  ];

  let password = chars
    .map((set) => set[Math.floor(Math.random() * set.length)])
    .join("");

  while (password.length < 8) {
    const randomSet = chars[Math.floor(Math.random() * chars.length)];
    password += randomSet[Math.floor(Math.random() * randomSet.length)];
  }

  return password;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "AED", // INR uses Indian grouping
    maximumFractionDigits: 0,
  }).format(amount);
}

export function toReadableFormat(input: string): string {
  if (!input) return "";

  // Replace underscores or hyphens with space
  let result = input.replace(/[_-]/g, " ");

  // Insert space before capital letters (camelCase handling)
  result = result.replace(/([a-z])([A-Z])/g, "$1 $2");

  // Convert to lowercase and trim extra spaces
  return result.toLowerCase().trim();
}

export function toggleSlugOrURI(input: string | string[]): string {
  if (!input) return "";

  const processItem = (item: string) => {
    // Decode if contains % encoded characters
    if (/%[0-9A-Fa-f]{2}/.test(item)) {
      item = decodeURIComponent(item);
    }

    // Convert hyphens and underscores to spaces
    return item.replace(/[-_]/g, " ");
  };

  if (Array.isArray(input)) {
    return input.map(processItem).join("|");
  } else {
    return processItem(input);
  }
}

export const formatChatTimestamp = (input: Date | Timestamp): string => {
  const date = input instanceof Timestamp ? input.toDate() : input;
  const now = new Date();

  const isToday = date?.toDateString() === now?.toDateString();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date?.toDateString() === yesterday?.toDateString();

  const daysAgo = Math.floor(
    (now?.getTime() - date?.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (isToday) {
    // ✅ Return time like "09:30 AM"
    return date?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } else if (isYesterday) {
    return "Yesterday";
  } else if (daysAgo < 7) {
    // ✅ Return day name like "Monday"
    return date?.toLocaleDateString([], { weekday: "long" });
  } else {
    // ✅ Return date like "Mar 12, 2025"
    return date?.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
};

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

export const getPasswordStrength = (password: string) => {
  if (!password) return { score: 0, label: "", color: "" };

  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=[\]{}|;:,.<>?]/.test(password)) score++;

  if (score <= 2) return { score: score * 20, label: "Weak", color: "#ef4444" };
  if (score <= 3) return { score: score * 20, label: "Fair", color: "#f59e0b" };
  if (score <= 4) return { score: score * 20, label: "Good", color: "#10b981" };
  return { score: 100, label: "Strong", color: "#059669" };
};
