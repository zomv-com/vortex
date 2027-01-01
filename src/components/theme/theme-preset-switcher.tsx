"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme/theme-provider";
import { THEME_PRESETS, type ThemePreset } from "@/lib/theme/config";

const PRESET_OPTIONS: {
  value: ThemePreset;
  label: string;
  color: string;
}[] = [
  {
    value: "default",
    label: "Default",
    color: "oklch(0.205 0 0)",
  },
  {
    value: "brutalist",
    label: "Brutalist",
    color: "oklch(0.6489 0.237 26.9728)",
  },
  {
    value: "soft-pop",
    label: "Soft Pop",
    color: "oklch(0.5106 0.2301 276.9656)",
  },
  {
    value: "tangerine",
    label: "Tangerine",
    color: "oklch(0.64 0.17 36.44)",
  },
];

export function ThemePresetSwitcher() {
  const { preset, setPreset } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme presets"
      className="flex flex-wrap gap-2"
    >
      {THEME_PRESETS.map((value) => {
        const option = PRESET_OPTIONS.find((item) => item.value === value)!;
        const selected = preset === value;

        return (
          <Button
            key={value}
            type="button"
            variant={selected ? "secondary" : "outline"}
            size="sm"
            aria-pressed={selected}
            onClick={() => setPreset(value)}
          >
            <span
              aria-hidden="true"
              className="size-3 rounded-full border border-foreground/20"
              style={{ backgroundColor: option.color }}
            />
            {option.label}
            {selected && <Check aria-hidden="true" />}
          </Button>
        );
      })}
    </div>
  );
}
