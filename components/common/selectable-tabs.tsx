/* eslint-disable @typescript-eslint/no-explicit-any */
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface FilterToggleGroupProps {
  options: string[];
  type: "single" | "multiple";
  value: string | string[];
  onChange: (val: any) => void;
  label?: string;
}

export const FilterToggleGroup: React.FC<FilterToggleGroupProps> = ({
  options,
  type,
  value,
  onChange,
  label,
}) => {
  return (
    <div className="space-y-2">
      {label && <label className="text-h4 font-normal">{label}</label>}

      {type === "single" ? (
        <ToggleGroup
          type="single"
          value={value as string}
          onValueChange={onChange}
        >
          {options.map((opt) => (
            <ToggleGroupItem key={opt} value={opt}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      ) : (
        <ToggleGroup
          type="multiple"
          value={value as string[]}
          onValueChange={onChange}
        >
          {options.map((opt) => (
            <ToggleGroupItem key={opt} value={opt}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
    </div>
  );
};
