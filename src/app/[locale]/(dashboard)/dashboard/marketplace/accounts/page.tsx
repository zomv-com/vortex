import { getLocale } from "next-intl/server";
import { ArrowLeftRight, UserRound } from "lucide-react";
import Link from "next/link";

export default async function MarketplaceAccountsPage() {
  const locale = await getLocale();
  const ar = locale === "ar";

  return (
    <main dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">
          {ar ? "بيع وشراء الحسابات" : "Buy & Sell Accounts"}
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          {ar ? "مساحة مستقلة لتداول حسابات الألعاب داخل VORTEX." : "A dedicated space for game account trading on VORTEX."}
        </p>
      </div>

      <section className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 px-5 py-12 text-center vortex-glass-card">
        <div className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          <UserRound className="size-6" />
        </div>
        <h2 className="font-semibold">
          {ar ? "قسم الحسابات قيد التجهيز" : "Account trading is being prepared"}
        </h2>
        <p className="max-w-md text-sm leading-6 text-muted-foreground">
          {ar ? "ستظهر الحسابات المعروضة للبيع هنا بعد تجهيز نظام الحسابات وربطه بالـBackend." : "Account listings will appear here once the account system is ready and connected to the backend."}
        </p>
        <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-muted/70 px-3 py-2 text-xs text-muted-foreground">
          <ArrowLeftRight className="size-4" />
          {ar ? "لا توجد حسابات معروضة حاليًا" : "No accounts listed yet"}
        </div>
        <Link href="/dashboard/marketplace" className="mt-2 text-sm font-medium text-primary hover:underline">
          {ar ? "العودة إلى السوق" : "Back to Marketplace"}
        </Link>
      </section>
    </main>
  );
}
