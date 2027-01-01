"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { themeScript } from "@/lib/theme/theme-script";

export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;

    inserted.current = true;

    return (
      <script
        dangerouslySetInnerHTML={{ __html: themeScript }}
      />
    );
  });

  return null;
}
