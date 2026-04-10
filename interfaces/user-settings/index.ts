export interface UserSettings {
  _id: string;
  userId: string;
  language: string;
  notificationsEnabled: boolean;
  darkMode: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
}

export interface UserSettingsPayload {
  darkMode: boolean;
  notificationsEnabled: boolean;
  userId: string;
}

export interface UserSettingsApiResponse {
  status: number;
  data: UserSettings;
  timestamp: string;
}
