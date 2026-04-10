import { Settings } from "lucide-react";

export function SettingsHeader() {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <Settings className="h-5 w-5 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      </div>
      <p className="text-gray-600">
        Manage your account preferences and settings
      </p>
    </div>
  );
}
