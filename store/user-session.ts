import { User } from "@/interfaces/user";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserSession {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
}

interface UserSessionStore extends UserSession {
  // Actions
  setSession: (session: UserSession) => void;
  clearSession: () => void;
  updateUser: (user: Partial<User>) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  isAuthenticated: () => boolean;
  getUserId: () => string | null;
  getUserRole: () => string | null;
}

export const useUserSessionStore = create<UserSessionStore>()(
  persist(
    (set, get) => ({
      // Initial state
      accessToken: null,
      refreshToken: null,
      user: null,

      // Actions
      setSession: (session: UserSession) => {
        set({
          accessToken: session.accessToken,
          refreshToken: session.refreshToken,
          user: session.user,
        });
      },

      clearSession: () => {
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
        });
      },

      updateUser: (userData: Partial<User>) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...userData },
          });
        }
      },

      setTokens: (accessToken: string, refreshToken: string) => {
        set({
          accessToken,
          refreshToken,
        });
      },

      isAuthenticated: () => {
        const { accessToken, user } = get();
        return !!(accessToken && user);
      },

      getUserId: () => {
        const { user } = get();
        return user?._id || null;
      },

      getUserRole: () => {
        const { user } = get();
        return user?.role?.name || null;
      },
    }),
    {
      name: "user-session-storage", // unique name for localStorage key
      storage: createJSONStorage(() => localStorage), // specify localStorage
      // Optional: You can add a version and migration logic
      version: 1,
      // Optional: Specify which parts to persist (by default, everything is persisted)
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);
