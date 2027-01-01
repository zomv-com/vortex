"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme/theme-provider";
import {
  Store,
  Gamepad2,
  PanelsTopLeft,
  ShoppingBag,
  Heart,
  MessageCircle,
  Package,
  Wallet,
  UserRound,
  Crown,
  Settings,
  ArrowLeftRight,
  UsersRound,
  Bot,
  Gift,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { siGmail, siX, siWhatsapp, siTelegram } from "simple-icons";
import { Link, usePathname } from "@/i18n/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

type Mode = "buyer" | "seller";

type NavigationItem = {
  key: string;
  icon: LucideIcon;
};

const buyerItems: NavigationItem[] = [
  { key: "marketplace", icon: Store },
  { key: "games", icon: Gamepad2 },
  { key: "accountTrading", icon: UsersRound },
  { key: "pubgPopular", icon: ArrowLeftRight },
  { key: "assistant", icon: Bot },
  { key: "giftCards", icon: Gift },
  { key: "myOrders", icon: ShoppingBag },
  { key: "favorites", icon: Heart },
  { key: "messages", icon: MessageCircle },
];

const sellerItems: NavigationItem[] = [
  { key: "myProducts", icon: Package },
  { key: "salesOrders", icon: ShoppingBag },
  { key: "earnings", icon: Wallet },
];

const accountItems: NavigationItem[] = [
  { key: "myProfile", icon: UserRound },
  { key: "premium", icon: Crown },
  { key: "settings", icon: Settings },
];

const socialLinks = [
  { label: "Gmail", href: "mailto:vortex777xx@gmail.com", icon: siGmail },
  { label: "Twitter", href: "https://x.com/KamlHmzt19451", icon: siX },
  { label: "WhatsApp", href: "https://wa.me/201114590575", icon: siWhatsapp },
  { label: "Telegram", href: "https://t.me/uuxii7", icon: siTelegram },
];

export function AppSidebar({
  side,
  direction,
}: {
  side: "left" | "right";
  direction: "ltr" | "rtl";
}) {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const pathname = usePathname();
  const [mode, setMode] = useState<Mode>("buyer");
  const { sidebarStyle, sidebarCollapseMode } = useTheme();
  const sidebarContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sidebarContentRef.current;
    if (!root) return;

    let startButton: HTMLElement | null = null;
    let preview: HTMLElement | null = null;
    let dragging = false;
    let startX = 0;
    let startY = 0;

    const findButton = (x: number, y: number) => {
      const element = document.elementFromPoint(x, y);
      if (!(element instanceof Element)) return null;
      const button = element.closest<HTMLElement>('[data-slot="sidebar-menu-button"]');
      return button && root.contains(button) && button.matches("a[href]") ? button : null;
    };

    const setPreview = (next: HTMLElement | null) => {
      if (preview === next) return;
      preview?.removeAttribute("data-drag-preview");
      preview = next;
      preview?.setAttribute("data-drag-preview", "true");
    };

    const reset = () => {
      setPreview(null);
      startButton = null;
      dragging = false;
    };

    const onStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return reset();
      const touch = event.touches[0];
      const button = findButton(touch.clientX, touch.clientY);
      if (!button) return;
      reset();
      startButton = button;
      startX = touch.clientX;
      startY = touch.clientY;
    };

    const onMove = (event: TouchEvent) => {
      if (event.touches.length !== 1 || !startButton) return;
      const touch = event.touches[0];
      const target = findButton(touch.clientX, touch.clientY);

      if (!dragging) {
        const moved = Math.abs(touch.clientX - startX) > 8 || Math.abs(touch.clientY - startY) > 8;
        if (!moved || !target || target === startButton) return;
        dragging = true;
      }

      event.preventDefault();
      setPreview(target);
    };

    const onEnd = (event: TouchEvent) => {
      if (dragging) {
        event.preventDefault();
        const target = preview;
        reset();
        target?.click();
      } else reset();
    };

    root.addEventListener("touchstart", onStart, { passive: true });
    root.addEventListener("touchmove", onMove, { passive: false });
    root.addEventListener("touchend", onEnd, { passive: false });
    root.addEventListener("touchcancel", reset, { passive: true });

    return () => {
      reset();
      root.removeEventListener("touchstart", onStart);
      root.removeEventListener("touchmove", onMove);
      root.removeEventListener("touchend", onEnd);
      root.removeEventListener("touchcancel", reset);
    };
  }, []);


  const renderNavigationItem = (item: NavigationItem) => {
    const Icon = item.icon;

    const routes: Record<string, string> = {
      marketplace: "/dashboard/marketplace",
      accountTrading: "/dashboard/marketplace/accounts",
      games: "/dashboard/marketplace/preview",
      pubgPopular: "/dashboard/pubg-popular",
      assistant: "/dashboard/assistant",
      giftCards: "/dashboard/gift-cards",
      premium: "/dashboard/premium",
    };

    const href = routes[item.key];
    if (href) {
      const labels: Record<string, string> = {
        marketplace: locale === "ar" ? "السوق" : "Marketplace",
        accountTrading: locale === "ar" ? "بيع وشراء الحسابات" : "Buy & Sell Accounts",
        games: locale === "ar" ? "الألعاب" : "Games",
        pubgPopular: t("pubgPopular"),
        assistant: t("assistant"),
        giftCards: locale === "ar" ? "بطاقات الهدايا" : "Gift Cards",
        premium: t("premium"),
      };
      const label = labels[item.key];

      return (
        <SidebarMenuItem key={item.key}>
          <SidebarMenuButton
            render={<Link href={href} prefetch />}
            isActive={item.key === "marketplace" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)}
            tooltip={label}
          >
            <Icon />
            <span>{label}</span>
          </SidebarMenuButton>
          <SidebarMenuBadge className={item.key === "pubgPopular" || item.key === "assistant" || item.key === "accountTrading" || item.key === "giftCards" || item.key === "premium" ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}>
            {item.key === "pubgPopular" || item.key === "assistant" || item.key === "accountTrading" || item.key === "giftCards" || item.key === "premium" ? t("beta") : t("new")}
          </SidebarMenuBadge>
        </SidebarMenuItem>
      );
    }

    return (
      <SidebarMenuItem key={item.key}>
        <SidebarMenuButton
          render={<button type="button" />}
          disabled
          className="pe-20"
          tooltip="Soon"
        >
          <Icon />
          <span>{t(item.key)}</span>
        </SidebarMenuButton>
        <SidebarMenuBadge className="text-emerald-600 dark:text-emerald-400">Soon</SidebarMenuBadge>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar side={side} dir={direction} variant={sidebarStyle} collapsible={sidebarCollapseMode}>
      <SidebarHeader className="gap-4 p-4">
        <div className="flex items-center gap-2">

          <span dir="ltr" className="vortex-wordmark" aria-label="VORTEX"><span>V</span><span>O</span><span>R</span><span>T</span><span>E</span><span>X</span></span>
        </div>

        <div className="grid grid-cols-2 gap-1 rounded-lg bg-sidebar-accent/60 p-1 group-data-[collapsible=icon]:hidden">
          <button
            type="button"
            aria-pressed={mode === "buyer"}
            onClick={() => setMode("buyer")}
            className={`rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
              mode === "buyer"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            }`}
          >
            {t("buyerMode")}
          </button>
          <button
            type="button"
            aria-pressed={mode === "seller"}
            onClick={() => setMode("seller")}
            className={`rounded-md px-2 py-2 text-xs font-semibold transition-colors ${
              mode === "seller"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            }`}
          >
            {t("sellerMode")}
          </button>
        </div>


      </SidebarHeader>

      <SidebarContent ref={sidebarContentRef}>
        <SidebarGroup>
          <SidebarGroupLabel>{t("navigation")}</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<Link href="/dashboard" />}
                isActive={pathname === "/dashboard"}
                tooltip="VORTEX"
              >
                <span>{t("overview")}</span>

              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>
            {mode === "buyer" ? t("workspace") : t("sellerCenter")}
          </SidebarGroupLabel>
          <SidebarMenu>
            {(mode === "buyer" ? buyerItems : sellerItems).map(renderNavigationItem)}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>{t("account")}</SidebarGroupLabel>
          <SidebarMenu>{accountItems.map(renderNavigationItem)}</SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <div className="border-t border-sidebar-border p-3 group-data-[collapsible=icon]:p-2">
        <div className="grid grid-cols-4 gap-3 group-data-[collapsible=icon]:grid-cols-1">
          {socialLinks.map(({ label, href, icon }) => (
            <a key={label} href={href} target={label === "Gmail" ? undefined : "_blank"} rel="noopener noreferrer"
              aria-label={label} title={label}
              className="group flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-sidebar-accent">
              <svg viewBox="0 0 24 24" className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true" fill="currentColor">
                <path d={icon.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </Sidebar>
  );
}
