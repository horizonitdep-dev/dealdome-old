import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SettingsSectionType } from "@/types/user-setting";
import { SettingToggle } from "./toggle";

interface SettingsSectionProps {
  section: SettingsSectionType;
  onSettingChange: (id: string, value: boolean | string) => void;
}

export function SettingsSection({
  section,
  onSettingChange,
}: SettingsSectionProps) {
  return (
    <Card className="border-gray-200">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-gray-900">
          {section.title}
        </CardTitle>
        {section.description && (
          <CardDescription className="text-gray-600">
            {section.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        <div className="divide-y divide-gray-100">
          {section.items.map((item) => (
            <div key={item.id}>
              {item.type === "toggle" && (
                <SettingToggle
                  disabled={item.disabled}
                  id={item.id}
                  label={item.label}
                  description={item.description}
                  checked={item.value as boolean}
                  onCheckedChange={(checked) =>
                    onSettingChange(item.id, checked)
                  }
                />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
