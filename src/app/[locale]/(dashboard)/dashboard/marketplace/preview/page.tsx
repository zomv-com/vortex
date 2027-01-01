"use client";

import { useLocale } from "next-intl";
import { marketplaceGames } from "@/lib/marketplace-games";
import GameCard from "../_components/game-card";

const games = marketplaceGames;

export default function MarketplacePreviewPage() {
  const locale = useLocale();
  const ar = locale === "ar";

  return (
    <section dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            {ar ? "الألعاب" : "Games"}
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            {ar ? "اختر لعبتك لاستعراض خيارات الشحن والخدمات." : "Choose a game to explore top-ups and services."}
          </p>
        </div>
        <span className="shrink-0 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
          {games.length} {ar ? "لعبة" : "Games"}
        </span>
      </header>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {games.map(([shortName, fullName, file]) => (
          <GameCard
            key={file}
            shortName={shortName}
            fullName={fullName}
            file={file}
          />
        ))}
      </div>
    </section>
  );
}
