import Image from "next/image";
import Link from "next/link";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowLeft, PackageSearch, Store, WalletCards } from "lucide-react";
import { marketplaceGames } from "@/lib/marketplace-games";

export function generateStaticParams() {
  return marketplaceGames.map(([, , file]) => ({
    slug: file.replace(/\.webp$/, ""),
  }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function MarketplaceGamePage({ params }: Props) {
  const { slug } = await params;
  const game = marketplaceGames.find(([, , file]) => file.replace(/\.webp$/, "") === slug);
  if (!game) notFound();

  const [shortName, fullName, file] = game;
  const locale = await getLocale();
  const ar = locale === "ar";
  const categories = file === "com_tencent_ig.webp"
    ? [{ key: "topups", title: ar ? "شحن الألعاب" : "Game Top-Ups" }]
    : [];

  return (
    <main dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <Link href={`/${locale}/dashboard/marketplace`} className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft className="size-4" />
        {ar ? "العودة إلى السوق" : "Back to Marketplace"}
      </Link>

      <section className="flex justify-center">
        <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-sm vortex-glass-card">
          <div className="relative aspect-video w-full bg-background/50">
            <Image
              src={file === "com_tencent_ig.webp" ? "/images/marketplace/games/pubg-mobile-banner.webp" : file === "com_mobile_legends.webp" ? "/images/marketplace/games/mobile-legends-banner.webp" : file === "com_activision_callofduty_shooter.webp" ? "/images/marketplace/games/cod-mobile-banner.webp" : file === "com_dts_freefireth.webp" ? "/images/marketplace/games/free-fire-banner.webp" : `/images/marketplace/games/${file}`}
              alt={fullName}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 768px"
              className={file === "com_tencent_ig.webp" ? "object-cover" : "object-contain p-8"}
            />
          </div>
          <div className="flex items-center justify-center border-t border-border/70 px-4 py-4">
            <h1 className="text-xl font-extrabold tracking-wide">{fullName}</h1>
          </div>
        </div>
      </section>

      {categories.length > 0 ? categories.map((category) => (
        <section key={category.key} className="space-y-4">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <WalletCards className="size-5 text-primary" />
              {category.title}
            </h2>
            <p className="text-sm text-muted-foreground">
              {ar ? "ستظهر هنا باقات الشحن التي ينشرها التجار." : "Top-up packages published by sellers will appear here."}
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 px-5 py-10 vortex-glass-card text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <Store className="size-6" />
            </div>
            <h3 className="font-semibold">{ar ? "لا توجد عروض متاحة حاليًا" : "No offers available yet"}</h3>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              {ar ? "عندما ينشر التجار باقات الشحن وأسعارهم الفعلية، ستظهر هنا." : "Real seller top-up offers and prices will appear here when published."}
            </p>
            <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-muted/70 px-3 py-2 text-xs text-muted-foreground">
              <PackageSearch className="size-4" />
              {ar ? "العروض حسب بيانات التجار الفعلية" : "Offers use real seller data"}
            </div>
          </div>
        </section>
      )) : (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 px-5 py-8 text-center text-sm text-muted-foreground vortex-glass-card">
          {ar ? "أقسام الخدمات لهذه اللعبة لم تُحدد بعد." : "Service categories for this game have not been configured yet."}
        </div>
      )}
    </main>
  );
}
