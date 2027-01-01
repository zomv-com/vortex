"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import { Search, Store } from "lucide-react";
import { marketplaceGames } from "@/lib/marketplace-games";
import GameCard from "./_components/game-card";

export default function MarketplacePage() {
  const locale = useLocale();
  const ar = locale === "ar";
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredGames = useMemo(() => {
    const q = search.trim().toLocaleLowerCase();
    if (!q) return [...marketplaceGames];
    return marketplaceGames.filter(([, name, file]) =>
      `${name} ${file}`.toLocaleLowerCase().includes(q)
    );
  }, [search]);

  const visibleGames = search.trim() || showAll
    ? filteredGames
    : filteredGames.slice(0, 12);

  return (
    <section dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <header className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">
              {ar ? "السوق" : "Marketplace"}
            </h1>
            <p className="text-sm leading-6 text-muted-foreground">
              {ar ? "اكتشف الألعاب المتاحة في سوق VORTEX." : "Explore games available on VORTEX."}
            </p>
          </div>
          <span className="shrink-0 rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {ar ? "نسخة تجريبية" : "Demo"}
          </span>
        </div>

        <label className="flex h-11 w-full items-center gap-3 rounded-xl border border-border bg-card px-3 focus-within:border-primary">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => { setSearch(event.target.value); setShowAll(true); }}
            placeholder={ar ? "ابحث عن لعبة..." : "Search games..."}
            aria-label={ar ? "ابحث عن لعبة" : "Search games"}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
      </header>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold">
              {search.trim() ? (ar ? "نتائج البحث" : "Search Results") : (ar ? "الألعاب المتاحة" : "Explore Games")}
            </h2>
            <p className="text-sm text-muted-foreground">
              {ar ? `${filteredGames.length} لعبة` : `${filteredGames.length} games`}
            </p>
          </div>
          <Link href={`/${locale}/dashboard/marketplace/preview`} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            {ar ? "معاينة كل الألعاب" : "Preview all games"}
          </Link>
        </div>

        {visibleGames.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {visibleGames.map(([shortName, fullName, file]) => (
              <GameCard
                key={file}
                shortName={shortName}
                fullName={fullName}
                file={file}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed px-4 py-10 vortex-glass-card text-center text-sm text-muted-foreground">
            <Store className="mx-auto mb-3 size-6 opacity-60" />
            {ar ? "لا توجد ألعاب تطابق البحث." : "No games match your search."}
          </div>
        )}

        {!search.trim() && !showAll && filteredGames.length > 12 && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="w-full rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            {ar ? `عرض كل الألعاب (${filteredGames.length})` : `Show all games (${filteredGames.length})`}
          </button>
        )}
      </section>
    </section>
  );
}
