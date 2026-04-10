"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface SettingToggleProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function SettingToggle({
  id,
  label,
  description,
  checked,
  onCheckedChange,
  disabled = false,
}: SettingToggleProps) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="space-y-1 flex-1">
        <Label
          htmlFor={id}
          className="text-sm font-medium text-gray-900 cursor-pointer"
        >
          {label}
        </Label>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className="ml-4"
      />
    </div>
  );
}
