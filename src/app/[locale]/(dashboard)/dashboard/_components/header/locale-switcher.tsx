"use client";

import { useTransition } from "react";
import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <Button
      variant="ghost"
      size="icon"
      className="vortex-glass-control !h-9"
      disabled={isPending}
      aria-busy={isPending}
      onClick={() => {
        startTransition(() => router.replace(pathname, { locale: nextLocale }));
      }}
      aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      title={locale === "ar" ? "English" : "العربية"}
    >
      <Languages className="size-4" />
    </Button>
  );
}
