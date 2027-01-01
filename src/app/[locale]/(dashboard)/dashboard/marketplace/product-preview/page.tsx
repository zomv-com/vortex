import Image from "next/image";
import { useLocale } from "next-intl";
import { BadgePercent, ShieldCheck, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const products = [
  {
    image: "com_dts_freefireth.webp",
    game: { ar: "فري فاير", en: "Free Fire" },
    title: { ar: "شحن جواهر فري فاير", en: "Free Fire Diamonds Top-up" },
    price: "150",
    oldPrice: "200",
    discount: "25%",
    cover: "from-orange-500/25 via-rose-500/10 to-background",
  },
  {
    image: "com_tencent_ig.webp",
    game: { ar: "ببجي موبايل", en: "PUBG Mobile" },
    title: { ar: "شحن شدات ببجي", en: "PUBG Mobile UC Top-up" },
    price: "250",
    oldPrice: "300",
    discount: "17%",
    cover: "from-sky-500/25 via-indigo-500/10 to-background",
  },
  {
    image: "com_miHoYo_GenshinImpact.webp",
    game: { ar: "جينشن إمباكت", en: "Genshin Impact" },
    title: { ar: "رصيد جينشن إمباكت", en: "Genshin Impact Credit" },
    price: "180",
    oldPrice: "220",
    discount: "18%",
    cover: "from-violet-500/25 via-fuchsia-500/10 to-background",
  },
];

export default function ProductPreviewPage() {
  const locale = useLocale();
  const ar = locale === "ar";

  return (
    <main dir={ar ? "rtl" : "ltr"} className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl space-y-7 px-4 py-7 sm:px-6">
        <header className="space-y-2">
          <p className="text-xs font-semibold tracking-widest text-muted-foreground">
            VORTEX / MARKETPLACE PREVIEW
          </p>
          <h1 className="text-2xl font-bold">
            {ar ? "معاينة كروت المنتجات" : "Product Cards Preview"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {ar
              ? "معاينة أولية لتصميم المنتجات قبل اعتمادها في السوق."
              : "A first look at product cards before marketplace approval."}
          </p>
          <div className="inline-flex rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
            {ar ? "كل الأسعار والتقييمات وبيانات البائعين تجريبية." : "All prices, ratings and seller details are sample data."}
          </div>
        </header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.image} className="min-w-0 border-foreground/10 transition-shadow duration-200 hover:shadow-lg">
              <div className={`relative isolate flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${product.cover}`}>
                <div className="pointer-events-none absolute -end-10 -top-16 size-52 rounded-full border border-foreground/10" />
                <div className="pointer-events-none absolute -start-12 -bottom-24 size-56 rounded-full border border-foreground/10" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--background)/0.05),hsl(var(--background)/0.65))]" />
                <div className="relative flex size-32 items-center justify-center rounded-[1.8rem] border border-white/30 bg-white/10 p-3 shadow-[0_18px_45px_-15px_rgba(0,0,0,0.45)] backdrop-blur-md sm:size-36">
                  <Image
                    src={`/images/marketplace/games/${product.image}`}
                    alt={product.game[ar ? "ar" : "en"]}
                    width={128}
                    height={128}
                    sizes="144px"
                    className="size-full rounded-2xl object-contain drop-shadow-xl"
                  />
                </div>
                <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-lg border border-border/60 bg-background/85 px-2.5 py-1.5 text-xs font-bold shadow-sm backdrop-blur">
                  <BadgePercent className="size-3.5" />
                  {ar ? `خصم ${product.discount}` : `${product.discount} OFF`}
                </span>
                <span className="absolute bottom-3 start-3 rounded-lg border border-border/60 bg-background/85 px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur">
                  {product.game[ar ? "ar" : "en"]}
                </span>
                <span className="absolute bottom-3 end-3 text-[10px] font-semibold tracking-[0.2em] text-foreground/50">
                  VORTEX
                </span>
              </div>

              <CardContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <h2 className="font-semibold leading-6">
                    {product.title[ar ? "ar" : "en"]}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      4.8 ({ar ? "تجريبي" : "Demo"})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="size-3.5" />
                      {ar ? "بائع تجريبي" : "Demo seller"}
                    </span>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3 border-t border-border pt-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold tabular-nums">{product.price}</span>
                      <span className="text-xs text-muted-foreground">{ar ? "جنيه" : "EGP"}</span>
                    </div>
                    <span className="text-xs text-muted-foreground line-through">
                      {product.oldPrice} {ar ? "جنيه" : "EGP"}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" disabled>
                    {ar ? "معاينة فقط" : "Preview only"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
