export interface UserSettings {
  notificationsEnabled: boolean;
  darkMode: boolean;
}

export interface SettingsSection {
  title: string;
  description?: string;
  items: SettingItem[];
}

export interface SettingItem {
  id: string;
  label: string;
  description?: string;
  type: "toggle" | "select" | "input";
  value: boolean | string;
  options?: { label: string; value: string }[];
  disabled?: boolean;
}

export type SettingsSectionType = SettingsSection;
