"use client";

import * as React from "react";
import {
  CornerDownLeft,
  Gift,
  Gamepad2,
  Headphones,
  LayoutDashboard,
  Search,
  Store,
  WalletCards,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type SearchEntry = {
  id: string;
  label: string;
  description: string;
  keywords: string[];
  href: string;
  group: "navigation" | "categories" | "products";
  icon: LucideIcon;
};

function normalize(value: string, locale: string) {
  return value
    .toLocaleLowerCase(locale === "ar" ? "ar" : "en")
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .trim();
}

export function SearchDialog() {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const router = useRouter();

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  const entries = React.useMemo<SearchEntry[]>(() => [
    {
      id: "overview",
      label: t("overview"),
      description: t("title"),
      keywords: ["overview", "dashboard", "الرئيسية", "لوحة التحكم", "نظرة عامة"],
      href: "/dashboard",
      group: "navigation",
      icon: LayoutDashboard,
    },
    {
      id: "marketplace",
      label: t("marketplaceTitle"),
      description: t("marketplaceDescription"),
      keywords: ["marketplace", "store", "shop", "السوق", "متجر"],
      href: "/dashboard/marketplace",
      group: "navigation",
      icon: Store,
    },
    {
      id: "top-ups",
      label: t("topUps"),
      description: t("categoriesTitle"),
      keywords: ["top up", "top-ups", "recharge", "شحن", "شحن الألعاب"],
      href: "/dashboard/marketplace",
      group: "categories",
      icon: WalletCards,
    },
    {
      id: "game-accounts",
      label: t("gameAccounts"),
      description: t("categoriesTitle"),
      keywords: ["accounts", "gaming accounts", "حسابات", "حسابات الألعاب"],
      href: "/dashboard/marketplace",
      group: "categories",
      icon: Gamepad2,
    },
    {
      id: "gift-cards",
      label: t("giftCards"),
      description: t("categoriesTitle"),
      keywords: ["gift", "cards", "بطاقات", "هدايا", "بطاقات الهدايا"],
      href: "/dashboard/marketplace",
      group: "categories",
      icon: Gift,
    },
    {
      id: "game-services",
      label: t("gameServices"),
      description: t("categoriesTitle"),
      keywords: ["services", "gaming services", "خدمات", "خدمات الألعاب"],
      href: "/dashboard/marketplace",
      group: "categories",
      icon: Headphones,
    },
    {
      id: "product-one",
      label: t("productOneName"),
      description: t("productOneCategory"),
      keywords: ["game top-up", "شحن الألعاب", "شحن رقمي"],
      href: "/dashboard/marketplace",
      group: "products",
      icon: Gamepad2,
    },
    {
      id: "product-two",
      label: t("productTwoName"),
      description: t("productTwoCategory"),
      keywords: ["game credit", "رصيد ألعاب", "منتجات رقمية"],
      href: "/dashboard/marketplace",
      group: "products",
      icon: WalletCards,
    },
    {
      id: "product-three",
      label: t("productThreeName"),
      description: t("productThreeCategory"),
      keywords: ["gift card", "بطاقة هدايا", "بطاقات رقمية"],
      href: "/dashboard/marketplace",
      group: "products",
      icon: Gift,
    },
    {
      id: "product-four",
      label: t("productFourName"),
      description: t("productFourCategory"),
      keywords: ["gaming service", "خدمة ألعاب", "خدمات رقمية"],
      href: "/dashboard/marketplace",
      group: "products",
      icon: Headphones,
    },
  ], [t]);

  const normalizedQuery = normalize(query, locale);

  const results = React.useMemo(() => entries.filter((entry) => {
    if (!normalizedQuery) return true;

    const searchableText = normalize(
      [entry.label, entry.description, ...entry.keywords].join(" "),
      locale,
    );

    return searchableText.includes(normalizedQuery);
  }), [entries, normalizedQuery]);

  const groups = [
    { id: "navigation", label: t("navigation") },
    { id: "categories", label: t("categoriesTitle") },
    { id: "products", label: t("featuredTitle") },
  ] as const;

  function openSearch() {
    setQuery("");
    setOpen(true);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) setQuery("");
  }

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "j"
      ) {
        event.preventDefault();
        if (open) {
          handleOpenChange(false);
        } else {
          openSearch();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  function handleSelect(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  function handleInputKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Enter" && results.length > 0) {
      event.preventDefault();
      handleSelect(results[0].href);
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="vortex-glass-control !h-9 !w-9 !min-w-9 shrink-0 text-muted-foreground"
        onClick={openSearch}
        aria-label={t("search")}
      >
        <Search className="size-4" />
      </Button>

      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetContent
          side="top"
          showCloseButton={false}
          className="mx-auto mt-[6vh] flex max-h-[58vh] w-[calc(100%-2rem)] max-w-lg flex-col overflow-hidden rounded-xl bg-popover/95 shadow-xl backdrop-blur-sm origin-top will-change-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[side=top]:data-starting-style:translate-y-[-8px] data-[side=top]:data-ending-style:translate-y-[-3px] data-starting-style:scale-[0.985] data-ending-style:scale-[0.995] motion-reduce:duration-0"
        >
          <SheetHeader className="shrink-0 gap-0 border-b p-2.5">
            <SheetTitle className="sr-only">{t("search")}</SheetTitle>
            <div className="flex items-center gap-2.5 rounded-lg border bg-muted/35 px-3 transition-colors focus-within:border-ring/50 focus-within:bg-muted/50">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <Input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchPlaceholder")}
                className="h-9 min-w-0 border-0 bg-transparent px-0 text-sm shadow-none placeholder:text-muted-foreground/75 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => handleOpenChange(false)}
                aria-label={t("closeSearch")}
              >
                <X className="size-4" />
              </Button>
            </div>
          </SheetHeader>

          <div className="min-h-0 space-y-2 overflow-y-auto px-3 pb-3 pt-2">
            {groups.map((group) => {
              const groupResults = results.filter(
                (entry) => entry.group === group.id,
              );

              if (groupResults.length === 0) return null;

              return (
                <section key={group.id} className="space-y-1">
                  <p className="px-2 pb-0.5 pt-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
                    {group.label}
                  </p>

                  {groupResults.map((entry) => {
                    const Icon = entry.icon;

                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => handleSelect(entry.href)}
                        className="group flex w-full items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-start text-sm transition-[background-color,border-color,transform] duration-200 ease-out hover:border-border/60 hover:bg-accent/70 hover:text-accent-foreground active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Icon className="size-4 shrink-0 text-muted-foreground" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{entry.label}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {entry.description}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                          {t("open")}
                          <CornerDownLeft className="size-3" />
                        </span>
                      </button>
                    );
                  })}
                </section>
              );
            })}

            {results.length === 0 && (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                {t("noResults")}
              </p>
            )}

            <div className="flex items-center justify-between border-t px-1 pt-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <CornerDownLeft className="size-3" />
                {locale === "ar" ? "للفتح" : "Open"}
              </span>
              <span className="flex items-center gap-1">
                <X className="size-3" />
                Esc
              </span>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
