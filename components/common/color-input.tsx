import React, { useState, useEffect } from "react";
import { Input } from "../ui/input";

interface ColorInputProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
  isInvalid?: boolean;
}

export function ColorInput({ value, onChange, isInvalid }: ColorInputProps) {
  const [hexValue, setHexValue] = useState(value);

  useEffect(() => {
    setHexValue(value);
  }, [value]);

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setHexValue(newValue);

    if (/^#[0-9A-Fa-f]{6}$/.test(newValue)) {
      onChange(newValue);
    }
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setHexValue(newColor);
    onChange(newColor);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={hexValue}
          onChange={handleColorPickerChange}
          className="h-10 w-10 rounded-md border border-gray-200 p-1 cursor-pointer"
        />
        <Input
          isInvalid={!!isInvalid}
          type="text"
          value={hexValue}
          onChange={handleHexChange}
          placeholder="#000000"
          className="flex-1 rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          pattern="^#[0-9A-Fa-f]{6}$"
        />
      </div>
    </div>
  );
}
