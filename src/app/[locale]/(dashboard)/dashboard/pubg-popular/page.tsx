"use client";

import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
import {
  ArrowLeftRight, BadgeCheck, Plus, Search, ShoppingBag,
  Tag, TrendingUp, UserRound, Wallet, X, Zap,
} from "lucide-react";

type OfferType = "sell" | "buy" | "swap";
type Listing = {
  id: number;
  type: OfferType;
  popularity: number;
  price?: number;
  uc?: number;
  seller: string;
  note: string;
};

const demoListings: Listing[] = [
  { id: 1, type: "sell", popularity: 2500, price: 180, seller: "VortexPlayer", note: "تسليم بعد الاتفاق والتأكيد." },
  { id: 2, type: "swap", popularity: 4000, uc: 325, seller: "PUBG Trader", note: "تبديل شعبية مقابل UC." },
  { id: 3, type: "buy", popularity: 1500, price: 100, seller: "GameZone", note: "مطلوب شعبية، السعر قابل للاتفاق." },
  { id: 4, type: "sell", popularity: 5000, price: 350, seller: "PopularShop", note: "عرض تجريبي داخل السوق." },
];

export default function PubgPopularPage() {
  const locale = useLocale();
  const ar = locale === "ar";
  const [filter, setFilter] = useState<"all" | OfferType>("all");
  const [query, setQuery] = useState("");
  const [listings, setListings] = useState(demoListings);
  const [createOpen, setCreateOpen] = useState(false);
  const [type, setType] = useState<OfferType>("sell");
  const [amount, setAmount] = useState("2500");
  const [price, setPrice] = useState("");
  const [uc, setUc] = useState("");
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");

  const copy = {
    title: ar ? "سوق الشعبية" : "Popularity Marketplace",
    desc: ar ? "اعرض الشعبية للبيع أو اطلبها أو بدّلها مقابل شدات UC." : "Sell popularity, request it, or swap it for PUBG UC.",
    demo: ar ? "بيانات تجريبية" : "Demo data",
    all: ar ? "كل العروض" : "All offers",
    sell: ar ? "بيع الشعبية" : "Sell",
    buy: ar ? "شراء الشعبية" : "Buy",
    swap: ar ? "تبديل مقابل UC" : "Swap for UC",
    create: ar ? "إنشاء بوست" : "Create post",
    search: ar ? "ابحث في العروض..." : "Search offers...",
    popularity: ar ? "الشعبية" : "Popularity",
    price: ar ? "السعر بالجنيه" : "Price in EGP",
    uc: ar ? "المطلوب من UC" : "UC requested",
    seller: ar ? "صاحب العرض" : "Posted by",
    details: ar ? "تفاصيل العرض" : "Offer details",
    buyAction: ar ? "طلب الصفقة" : "Request deal",
    empty: ar ? "مفيش عروض مطابقة حاليًا." : "No matching offers yet.",
    createTitle: ar ? "إنشاء بوست جديد" : "Create a new post",
    chooseType: ar ? "نوع البوست" : "Post type",
    amount: ar ? "كمية الشعبية" : "Popularity amount",
    note: ar ? "تفاصيل إضافية (اختياري)" : "Additional details (optional)",
    publish: ar ? "نشر البوست" : "Publish post",
    cancel: ar ? "إلغاء" : "Cancel",
    close: ar ? "إغلاق" : "Close",
    posted: ar ? "تمت إضافة البوست للمعاينة التجريبية." : "Post added to the local demo.",
    demoAction: ar ? "دي معاينة للواجهة فقط؛ إرسال الطلبات والصفقات هيتفعل بعد ربط النظام الخلفي." : "This is a UI demo. Deal requests will work after backend integration.",
    egp: ar ? "جنيه" : "EGP",
    units: ar ? "نقطة شعبية" : "popularity",
    ucShort: "UC",
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return listings.filter((item) => {
      const matchesType = filter === "all" || item.type === filter;
      const matchesQuery = !q || `${item.seller} ${item.note} ${item.popularity}`.toLocaleLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [filter, listings, query]);

  function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const popularity = Number(amount);
    const cash = Number(price);
    const ucAmount = Number(uc);
    if (!Number.isFinite(popularity) || popularity <= 0) return;
    if (type !== "swap" && (!Number.isFinite(cash) || cash <= 0)) return;
    if (type === "swap" && (!Number.isFinite(ucAmount) || ucAmount <= 0)) return;
    setListings((current) => [{
      id: Date.now(),
      type,
      popularity,
      price: type === "swap" ? undefined : cash,
      uc: type === "swap" ? ucAmount : undefined,
      seller: ar ? "أنت (تجريبي)" : "You (demo)",
      note: note.trim() || (ar ? "بوست تجريبي جديد." : "New demo post."),
    }, ...current]);
    setFilter("all");
    setQuery("");
    setCreateOpen(false);
    setNotice(copy.posted);
    setPrice("");
    setUc("");
    setNote("");
  }

  const money = (value: number) => `${value.toLocaleString(ar ? "ar-EG" : "en-US")} ${copy.egp}`;
  const number = (value: number) => value.toLocaleString(ar ? "ar-EG" : "en-US");

  return (
    <main dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ArrowLeftRight className="size-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{copy.title}</h1>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{copy.desc}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-400">
            <Zap className="size-3.5" /> {copy.demo}
          </span>
        </div>
        <button type="button" onClick={() => { setNotice(""); setCreateOpen(true); }}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90">
          <Plus className="size-4" /> {copy.create}
        </button>
      </header>

      {notice && (
        <div role="status" className="flex items-start justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3 text-sm">
          <span>{notice}</span>
          <button type="button" aria-label={copy.close} onClick={() => setNotice("")}><X className="size-4" /></button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { icon: TrendingUp, title: copy.sell, desc: ar ? "اعرض رصيد الشعبية للبيع" : "List popularity for sale" },
          { icon: ShoppingBag, title: copy.buy, desc: ar ? "اطلب كمية الشعبية المطلوبة" : "Request the amount you need" },
          { icon: ArrowLeftRight, title: copy.swap, desc: ar ? "بدّل الشعبية مقابل UC" : "Trade popularity for UC" },
        ].map(({ icon: Icon, title, desc }) => (
          <button key={title} type="button" onClick={() => { setType(title === copy.sell ? "sell" : title === copy.buy ? "buy" : "swap"); setCreateOpen(true); }}
            className="vortex-glass-card flex min-w-0 items-center gap-3 rounded-2xl border border-border/60 bg-card/70 p-4 text-start transition hover:border-primary/40 hover:bg-muted/30">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
            <span className="min-w-0"><span className="block text-sm font-semibold">{title}</span><span className="mt-1 block text-xs text-muted-foreground">{desc}</span></span>
          </button>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {([
              ["all", copy.all], ["sell", copy.sell], ["buy", copy.buy], ["swap", copy.swap],
            ] as const).map(([key, label]) => (
              <button key={key} type="button" onClick={() => setFilter(key)}
                className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${filter === key ? "bg-primary text-primary-foreground shadow-sm" : "border border-border/70 bg-card/60 text-muted-foreground hover:bg-muted"}`}>
                {label}
              </button>
            ))}
          </div>
          <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 sm:max-w-xs">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={copy.search}
              aria-label={copy.search} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          </label>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{copy.all}</h2>
          <span className="text-xs text-muted-foreground">{number(filtered.length)} {ar ? "عرض" : "offers"}</span>
        </div>

        {filtered.length ? (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => {
              const label = item.type === "sell" ? copy.sell : item.type === "buy" ? copy.buy : copy.swap;
              return (
                <article key={item.id} className="vortex-glass-card flex min-w-0 flex-col gap-4 rounded-2xl border border-border/70 bg-card/75 p-4 transition hover:border-primary/35">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${item.type === "sell" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : item.type === "buy" ? "bg-sky-500/10 text-sky-600 dark:text-sky-400" : "bg-violet-500/10 text-violet-600 dark:text-violet-400"}`}>{label}</span>
                    <span className="text-[11px] text-muted-foreground">#{item.id}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">{copy.popularity}</p>
                    <p className="text-2xl font-bold tabular-nums">{number(item.popularity)} <span className="text-sm font-medium text-muted-foreground">{copy.units}</span></p>
                  </div>
                  <div className="rounded-xl bg-muted/45 p-3">
                    <p className="text-xs text-muted-foreground">{item.type === "swap" ? copy.uc : copy.price}</p>
                    <p className="mt-1 text-lg font-bold text-primary">{item.type === "swap" ? `${number(item.uc || 0)} ${copy.ucShort}` : money(item.price || 0)}</p>
                  </div>
                  <p className="min-h-10 text-sm leading-6 text-muted-foreground">{item.note}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted"><UserRound className="size-4" /></span>
                      <span className="min-w-0 truncate text-xs font-medium">{item.seller}</span>
                      <BadgeCheck className="size-3.5 shrink-0 text-primary" />
                    </div>
                    <button type="button" onClick={() => setNotice(copy.demoAction)}
                      className="shrink-0 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90">
                      {copy.buyAction}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="vortex-glass-card rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">{copy.empty}</div>
        )}
      </section>

      {createOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-sm" onMouseDown={(e) => { if (e.target === e.currentTarget) setCreateOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="popular-create-title"
            className="vortex-glass-card my-auto w-full max-w-lg rounded-2xl border border-border/70 bg-popover p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 id="popular-create-title" className="text-lg font-bold">{copy.createTitle}</h2>
              <button type="button" aria-label={copy.close} onClick={() => setCreateOpen(false)} className="rounded-lg p-2 text-muted-foreground hover:bg-muted"><X className="size-4" /></button>
            </div>
            <form onSubmit={publish} className="space-y-4">
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium">{copy.chooseType}</legend>
                <div className="grid grid-cols-3 gap-2">
                  {(["sell", "buy", "swap"] as const).map((key) => (
                    <button key={key} type="button" onClick={() => setType(key)}
                      className={`min-h-10 rounded-xl border px-2 py-2 text-xs font-semibold ${type === key ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted/30 text-muted-foreground"}`}>
                      {key === "sell" ? copy.sell : key === "buy" ? copy.buy : copy.swap}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="block space-y-2 text-sm font-medium">{copy.amount}
                <input type="number" min="1" step="1" required value={amount} onChange={(e) => setAmount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border bg-background px-3 outline-none focus:border-primary" />
              </label>
              {type === "swap" ? (
                <label className="block space-y-2 text-sm font-medium">{copy.uc}
                  <input type="number" min="1" step="1" required value={uc} onChange={(e) => setUc(e.target.value)}
                    className="h-11 w-full rounded-xl border border-border bg-background px-3 outline-none focus:border-primary" />
                </label>
              ) : (
                <label className="block space-y-2 text-sm font-medium">{copy.price}
                  <input type="number" min="1" step="0.01" required value={price} onChange={(e) => setPrice(e.target.value)}
                    className="h-11 w-full rounded-xl border border-border bg-background px-3 outline-none focus:border-primary" />
                </label>
              )}
              <label className="block space-y-2 text-sm font-medium">{copy.note}
                <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)}
                  className="w-full resize-y rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary" />
              </label>
              <p className="text-xs leading-5 text-muted-foreground">{copy.demoAction}</p>
              <div className="flex gap-2 pt-1">
                <button type="submit" className="flex-1 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground">{copy.publish}</button>
                <button type="button" onClick={() => setCreateOpen(false)} className="rounded-xl border border-border px-4 py-3 text-sm font-medium">{copy.cancel}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
