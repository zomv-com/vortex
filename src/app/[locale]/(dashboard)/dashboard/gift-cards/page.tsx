"use client";

import { useLocale } from "next-intl";
import { Gift, Gamepad2 } from "lucide-react";

const platforms = [
  { name: "Steam", description: "Steam Wallet" },
  { name: "PlayStation", description: "PlayStation Store" },
  { name: "Xbox", description: "Xbox Gift Cards" },
];

export default function GiftCardsPage() {
  const ar = useLocale() === "ar";

  return (
    <section dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight">
            {ar ? "بطاقات الهدايا" : "Gift Cards"}
          </h1>
          <span className="rounded-md bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
            Beta
          </span>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">
          {ar
            ? "اكتشف فئات بطاقات الألعاب الرقمية."
            : "Explore digital gaming gift card categories."}
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          {ar ? "منصات وبطاقات الهدايا" : "Gift Card Platforms"}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {platforms.map((platform) => (
            <article
              key={platform.name}
              className="vortex-glass-card flex min-w-0 items-center gap-3 rounded-2xl border border-border/70 bg-card/70 p-4 shadow-sm"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Gamepad2 className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold">{platform.name}</h3>
                <p className="text-xs text-muted-foreground">{platform.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="vortex-glass-card rounded-2xl border border-dashed border-border p-8 text-center">
        <Gift className="mx-auto mb-3 size-7 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm font-semibold">
          {ar ? "بطاقات الهدايا غير متاحة للعرض حاليًا" : "No gift cards are available to display yet"}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {ar
            ? "ستظهر البطاقات هنا عند إضافة المنتجات."
            : "Gift cards will appear here when products are added."}
        </p>
      </div>
    </section>
  );
}
