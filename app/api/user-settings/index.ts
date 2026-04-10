import {
  UserSettings,
  UserSettingsApiResponse,
  UserSettingsPayload,
} from "@/interfaces/user-settings";
import { updateUserSettingsQueries } from "@/react-queries/user-settings";
import { axiosInstance } from "@/services/api-client";

export const updateUserSettings = async (
  data: UserSettingsPayload
): Promise<UserSettings> => {
  const response = await axiosInstance.put(
    updateUserSettingsQueries.updateUserSettings.endpoint,
    data
  );

  return response.data;
};

export const getUserSettings = async (): Promise<UserSettingsApiResponse> => {
  const response = await axiosInstance.get(
    updateUserSettingsQueries.getUserSettings.endpoint
  );

  return response.data;
};
