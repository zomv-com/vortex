"use client";

import { Check, Settings2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetDescription, SheetHeader,
  SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";
import { useTheme } from "@/lib/theme/theme-provider";
import {
  DEFAULT_THEME_MODE, DEFAULT_THEME_PRESET, DEFAULT_THEME_FONT,
  THEME_MODES, THEME_PRESETS, type ThemeMode, type ThemePreset,
  type ThemeFont,
} from "@/lib/theme/config";

const presets: { value: ThemePreset; color: string }[] = [
  { value: "default", color: "oklch(0.205 0 0)" },
  { value: "brutalist", color: "oklch(0.6489 0.237 26.9728)" },
  { value: "soft-pop", color: "oklch(0.5106 0.2301 276.9656)" },
  { value: "tangerine", color: "oklch(0.64 0.17 36.44)" },
];

const fonts: { value: ThemeFont; label: string }[] = [
  { value: "geist", label: "geist" },
  { value: "geistMono", label: "geistMono" },
  { value: "notoArabic", label: "notoArabic" },
  { value: "zain", label: "Zain" },
  { value: "inter", label: "inter" },
  { value: "notoSans", label: "notoSans" },
  { value: "nunitoSans", label: "nunitoSans" },
  { value: "figtree", label: "figtree" },
  { value: "roboto", label: "roboto" },
  { value: "raleway", label: "raleway" },
  { value: "dmSans", label: "dmSans" },
  { value: "publicSans", label: "publicSans" },
  { value: "outfit", label: "outfit" },
  { value: "interTight", label: "interTight" },
  { value: "jetBrainsMono", label: "jetBrainsMono" },
  { value: "notoSerif", label: "notoSerif" },
  { value: "robotoSlab", label: "robotoSlab" },
  { value: "merriweather", label: "merriweather" },
  { value: "lora", label: "lora" },
  { value: "playfairDisplay", label: "playfairDisplay" },
];

export function ThemeControls() {
  const t = useTranslations("Dashboard");
  const locale = useLocale();
  const ar = locale === "ar";
  const { mode, preset, font, setMode, setPreset, setFont, pageLayout, navbarBehavior, sidebarStyle, sidebarCollapseMode, setPageLayout, setNavbarBehavior, setSidebarStyle, setSidebarCollapseMode } = useTheme();

  const modes: { value: ThemeMode; label: string }[] = [
    { value: "light", label: t("light") },
    { value: "dark", label: t("dark") },
    { value: "system", label: t("system") },
  ];

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button type="button" variant="ghost" size="icon" className="vortex-glass-control !h-9" aria-label={t("appearanceSettings")} title={t("appearanceSettings")}>
            <Settings2 aria-hidden="true" />
          </Button>
        }
      />
      <SheetContent side="right" className="w-[min(88vw,380px)] overflow-y-auto">
        <SheetHeader className="border-b px-5 pb-4 pt-5">
          <SheetTitle>{t("appearanceSettings")}</SheetTitle>
          <SheetDescription>{t("appearanceDescription")}</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 px-5 pb-6">
          <section className="flex flex-col gap-3">
            <h3 className="font-semibold">{t("themeMode")}</h3>
            <div className="grid grid-cols-3 gap-2">
              {modes.map((item) => (
                <Button key={item.value} type="button" size="sm"
                  variant={mode === item.value ? "secondary" : "outline"}
                  aria-pressed={mode === item.value}
                  onClick={() => setMode(item.value)}>
                  {item.label}
                  {mode === item.value && <Check aria-hidden="true" />}
                </Button>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-semibold">{t("themeColors")}</h3>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((item) => (
                <Button key={item.value} type="button" size="sm"
                  variant={preset === item.value ? "secondary" : "outline"}
                  aria-pressed={preset === item.value}
                  onClick={() => setPreset(item.value)}>
                  <span className="size-3 shrink-0 rounded-full border border-foreground/20"
                    style={{ backgroundColor: item.color }} />
                  {item.value === "soft-pop" ? "Soft Pop" : item.value[0].toUpperCase() + item.value.slice(1)}
                  {preset === item.value && <Check aria-hidden="true" />}
                </Button>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-semibold">{t("font")}</h3>
            <div className="flex flex-col gap-2">
              {fonts.map((item) => (
                <Button key={item.value} type="button" size="sm"
                  variant={font === item.value ? "secondary" : "outline"}
                  aria-pressed={font === item.value}
                  onClick={() => setFont(item.value)}>
                  <span className="flex-1 text-start">{t(item.label)}</span>
                  {font === item.value && <Check aria-hidden="true" />}
                </Button>
              ))}
            </div>
          </section>


          {([
            { title: ar ? "تخطيط الصفحة" : "Page Layout", value: pageLayout, set: setPageLayout, options: [["centered", ar ? "مركزي" : "Centered"], ["fullWidth", ar ? "بعرض كامل" : "Full Width"]] },
            { title: ar ? "سلوك شريط التنقل" : "Navbar Behavior", value: navbarBehavior, set: setNavbarBehavior, options: [["sticky", "Sticky"], ["scroll", "Scroll"]] },
            { title: ar ? "نمط الشريط الجانبي" : "Sidebar Style", value: sidebarStyle, set: setSidebarStyle, options: [["inset", "Inset"], ["sidebar", "Sidebar"], ["floating", "Floating"]] },
            { title: ar ? "طريقة طي الشريط الجانبي" : "Sidebar Collapse Mode", value: sidebarCollapseMode, set: setSidebarCollapseMode, options: [["icon", "Icon"], ["offcanvas", "OffCanvas"]] },
          ] as const).map((group) => (
            <section key={group.title} className="flex flex-col gap-3">
              <h3 className="font-semibold">{group.title}</h3>
              <div className="grid grid-cols-2 gap-2">
                {group.options.map(([value, label]) => (
                  <Button key={value} type="button" size="sm" variant={group.value === value ? "secondary" : "outline"} aria-pressed={group.value === value} onClick={() => (group.set as (v: never) => void)(value as never)}>
                    {label}
                    {group.value === value && <Check aria-hidden="true" />}
                  </Button>
                ))}
              </div>
            </section>
          ))}
          <Button type="button" variant="outline" className="w-full"
            onClick={() => {
              setMode(DEFAULT_THEME_MODE);
              setPreset(DEFAULT_THEME_PRESET);
              setFont(DEFAULT_THEME_FONT);
              setPageLayout("fullWidth");
              setNavbarBehavior("sticky");
              setSidebarStyle("inset");
              setSidebarCollapseMode("icon");
            }}>
            {t("restoreDefaults")}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
