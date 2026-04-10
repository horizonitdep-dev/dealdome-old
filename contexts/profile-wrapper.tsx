"use client";

import React, { createContext, useContext } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getUserProFile } from "@/app/api/user";
import { userQueries } from "@/react-queries/user";
import type { UserProfileResponse } from "@/interfaces/user"; // update with your interface path
import { Logout } from "@/app/api/auth";
import { authQueries } from "@/react-queries/auth";
import { useUserSessionStore } from "@/store/user-session";

type UserProfileContextType = {
  userProfile: UserProfileResponse | undefined;
  isLoading: boolean;
  error: unknown;
  refetch: () => void;
};

const UserProfileContext = createContext<UserProfileContextType | undefined>(
  undefined
);

export const UserProfileProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user, clearSession, accessToken } = useUserSessionStore((s) => s);

  const { data, isFetching, error, refetch } = useQuery({
    queryKey: [userQueries.getUserProfile.key, user?._id],
    queryFn: () => getUserProFile(accessToken as string),
    enabled: !!user && !!accessToken,
  });

  const { mutateAsync } = useMutation({
    mutationKey: [authQueries.logout.key],
    mutationFn: Logout,
    onSuccess: () => {
      clearSession();
    },
  });
  if (error) {
    mutateAsync();
  }

  return (
    <UserProfileContext.Provider
      value={{
        userProfile: data,
        isLoading: isFetching,
        error,
        refetch,
      }}
    >
      {children}
    </UserProfileContext.Provider>
  );
};

export const useUserProfile = () => {
  const context = useContext(UserProfileContext);
  if (!context) {
    throw new Error("useUserProfile must be used within a UserProfileProvider");
  }
  return context;
};
