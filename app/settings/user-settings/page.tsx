"use client";

import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Save, RotateCcw, Loader } from "lucide-react";
import { SettingsSectionType, UserSettings } from "@/types/user-setting";
import { SettingsHeader } from "./components/header";
import { SettingsSection } from "./components/section";
import { updateUserSettingsQueries } from "@/react-queries/user-settings";
import { getUserSettings, updateUserSettings } from "@/app/api/user-settings";
import { useMutation, useQuery } from "@tanstack/react-query";
import ErrorMessage from "@/components/error-message";
import { useUserSessionStore } from "@/store/user-session";

export default function SettingsPage() {
  const { user } = useUserSessionStore((s) => s);

  const {
    data: userSettingsData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: [updateUserSettingsQueries.getUserSettings.key],
    queryFn: () => getUserSettings(),
  });

  const userSettings: UserSettings = useMemo(
    () => ({
      notificationsEnabled:
        userSettingsData?.data?.notificationsEnabled ?? false,
      darkMode: userSettingsData?.data?.darkMode ?? false,
    }),
    [userSettingsData]
  );

  const [settings, setSettings] = useState<UserSettings>(userSettings);
  const [hasChanges, setHasChanges] = useState(false);

  // Update state when data is loaded
  useEffect(() => {
    if (userSettingsData) {
      setSettings(userSettings);
    }
  }, [userSettingsData]);

  // Check for changes
  useEffect(() => {
    setHasChanges(JSON.stringify(settings) !== JSON.stringify(userSettings));
  }, [settings, userSettings]);

  const handleSettingChange = (id: string, value: boolean | string) => {
    setSettings((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSave = async () => {
    const userId = user?._id;
    if (!userId) return;
    await updateSettings({ userId, settings });
  };

  const { mutateAsync: updateSettings, isPending: isSaving } = useMutation({
    mutationKey: [updateUserSettingsQueries.updateUserSettings.key],
    mutationFn: ({
      userId,
      settings,
    }: {
      userId: string;
      settings: UserSettings;
    }) =>
      updateUserSettings({
        userId,
        darkMode: settings.darkMode,
        notificationsEnabled: settings.notificationsEnabled,
      }),
    onSuccess: () => {
      toast.success("Settings saved successfully");
      setHasChanges(false);
      refetch(); // revalidate  cache
    },
  });

  const handleReset = () => {
    setSettings(userSettings);
    toast.success("Settings reset to default");
  };

  const settingsSections: SettingsSectionType[] = [
    {
      title: "Notifications",
      description: "Manage how you receive notifications",
      items: [
        {
          id: "notificationsEnabled",
          label: "Enable Notifications",
          description:
            "Receive notifications about new messages, updates, and activities",
          type: "toggle",
          value: settings.notificationsEnabled,
        },
      ],
    },
    {
      title: "Appearance",
      description: "Customize how the app looks and feels",
      items: [
        {
          id: "darkMode",
          label: "Dark Mode",
          description: "Switch between light and dark themes",
          type: "toggle",
          value: settings.darkMode,
          disabled: true,
        },
      ],
    },
  ];

  if (isLoading) {
    return (
      <div className="flex h-1/2 w-full justify-center items-center">
        <Loader className="animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage
        className="text-5xl"
        errorTitle="Couldn't load settings"
        message="Something went wrong"
      />
    );
  }
  return (
    <div className="w-full mx-auto px-4 sm:px-0">
      <SettingsHeader />

      <div className="space-y-6">
        {settingsSections.map((section) => (
          <SettingsSection
            key={section.title}
            section={section}
            onSettingChange={handleSettingChange}
          />
        ))}

        {hasChanges && (
          <div className="flex flex-wrap gap-4 items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div>
              <p className="text-sm font-medium text-blue-900">
                You have unsaved changes
              </p>
              <p className="text-sm text-blue-700">
                Save your changes or reset to default settings
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                disabled={isSaving}
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
              <Button size="sm" onClick={handleSave} disabled={isSaving}>
                <Save className="h-4 w-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
