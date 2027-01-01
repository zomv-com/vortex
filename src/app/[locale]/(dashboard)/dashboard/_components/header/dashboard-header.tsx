"use client";

import { ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ThemeControls } from "@/components/theme/theme-controls";
import { LocaleSwitcher } from "./locale-switcher";
import { SearchDialog } from "./search-dialog";

export function DashboardHeader() {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <header data-vortex-dashboard-header className="sticky top-0 z-30 mx-2 flex h-14 shrink-0 items-center gap-2 sm:mx-4 border-b bg-background/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:gap-3 sm:px-4 vortex-glass-card">
      <SidebarTrigger className="vortex-glass-control !h-9 shrink-0" />
      <span aria-hidden="true" className="-ml-1 h-5 w-[3px] shrink-0 rounded-full bg-red-500" />

      <span dir="ltr" className="vortex-header-logo vortex-glass-brand" aria-label="VORTEX"><span>V</span><span>O</span><span>R</span><span>T</span><span>E</span><span>X</span></span>

      <Separator
        orientation="vertical"
        className="hidden h-5 sm:block"
      />

      <nav
        aria-label={t("navigation")}
        className="flex min-w-0 flex-1 items-center"
      >
        <ol className="flex min-w-0 items-center gap-2 text-sm">
          <li className="hidden shrink-0 text-muted-foreground sm:block">
            {t("title")}
          </li>
        </ol>

      </nav>

      <div className="flex shrink-0 items-center gap-1 rounded-xl p-0.5">
        <SearchDialog />
        <LocaleSwitcher />
        <ThemeControls />
      </div>
    </header>
  );
}
