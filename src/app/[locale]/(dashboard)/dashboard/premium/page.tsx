"use client";

import { useLocale } from "next-intl";
import {
  BadgeCheck, BarChart3, Bell, Check, Clock3,
  CreditCard, Crown, Headset, Sparkles, Store,
} from "lucide-react";

const buyerBenefits = [
  { icon: Headset, ar: "أولوية في الحصول على الدعم", en: "Priority customer support" },
  { icon: Sparkles, ar: "تجربة تسوق أكثر تميزًا", en: "An enhanced shopping experience" },
  { icon: BadgeCheck, ar: "عروض وخصومات حصرية عند توفرها", en: "Exclusive offers and discounts when available" },
  { icon: Bell, ar: "إشعارات بالعروض المميزة", en: "Notifications about featured offers" },
];

const sellerBenefits = [
  { icon: Store, ar: "إبراز المتجر بشكل مميز", en: "Enhanced store visibility" },
  { icon: Sparkles, ar: "أدوات إضافية لإدارة المنتجات والمبيعات", en: "Additional product and sales management tools" },
  { icon: BarChart3, ar: "إحصائيات وتحليلات وتقارير متقدمة", en: "Advanced analytics and performance reports" },
  { icon: Headset, ar: "أولوية في دعم البائعين", en: "Priority seller support" },
];

export default function PremiumPage() {
  const ar = useLocale() === "ar";

  const renderBenefits = (items: typeof buyerBenefits) => (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map(({ icon: Icon, ar: arabic, en }) => (
        <li key={en} className="flex min-w-0 items-start gap-3 rounded-xl border border-border/60 bg-background/50 p-3">
          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <span className="min-w-0 text-sm leading-6">{ar ? arabic : en}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <main dir={ar ? "rtl" : "ltr"} className="flex min-w-0 flex-col gap-6">
      <header className="flex flex-wrap items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <Crown className="size-6" aria-hidden="true" />
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight">VORTEX Premium</h1>
            <span className="rounded-md bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">Beta</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {ar ? "عضوية تمنح المشتري والبائع تجربة أكثر تميزًا داخل VORTEX." : "A membership designed to enhance the buyer and seller experience on VORTEX."}
          </p>
        </div>
      </header>

      <section className="vortex-glass-card rounded-2xl border border-primary/20 bg-card/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <CreditCard className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-semibold">{ar ? "حالة العضوية" : "Membership status"}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{ar ? "إدارة الاشتراك والترقية والتجديد من مكان واحد." : "Manage your membership, upgrade and renewal in one place."}</p>
            </div>
          </div>
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{ar ? "لا يوجد اشتراك نشط" : "No active membership"}</span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border/60 bg-background/50 p-4">
            <p className="text-xs text-muted-foreground">{ar ? "العضوية الحالية" : "Current membership"}</p>
            <p className="mt-1 font-semibold">{ar ? "الخطة المجانية" : "Free plan"}</p>
          </div>
          <div className="rounded-xl border border-border/60 bg-background/50 p-4">
            <p className="text-xs text-muted-foreground">{ar ? "تاريخ الانتهاء" : "Expiration date"}</p>
            <p className="mt-1 font-semibold">—</p>
          </div>
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
          <Clock3 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {ar ? "إدارة الاشتراكات والتجديد ستتاح بعد ربط خدمات العضوية والـBackend." : "Subscription and renewal management will be available after membership services and the backend are connected."}
        </p>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">{ar ? "مميزات العضوية للمشتري" : "Premium benefits for buyers"}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{ar ? "مزايا تساعدك على الاستمتاع بتجربة تسوق أفضل." : "Benefits designed for a better shopping experience."}</p>
        </div>
        {renderBenefits(buyerBenefits)}
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">{ar ? "مميزات العضوية للبائع" : "Premium benefits for sellers"}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{ar ? "أدوات ومزايا تساعدك على تطوير متجرك ومتابعة أدائه." : "Tools and benefits to help grow your store and track its performance."}</p>
        </div>
        {renderBenefits(sellerBenefits)}
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        <article className="vortex-glass-card rounded-2xl border border-border/70 bg-card/60 p-5">
          <div className="flex items-center gap-2">
            <Check className="size-5 text-primary" aria-hidden="true" />
            <h2 className="font-semibold">{ar ? "الخطط ومقارنة المزايا" : "Plans and benefits comparison"}</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{ar ? "ستظهر الخطط والأسعار والتفاصيل المعتمدة بعد إعدادها من إدارة المنصة." : "Plans, pricing and confirmed details will appear after they are configured by platform administration."}</p>
        </article>
        <article className="vortex-glass-card rounded-2xl border border-border/70 bg-card/60 p-5">
          <div className="flex items-center gap-2">
            <CreditCard className="size-5 text-primary" aria-hidden="true" />
            <h2 className="font-semibold">{ar ? "سجل المدفوعات" : "Payment history"}</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{ar ? "لا توجد مدفوعات لعرضها حاليًا. سيظهر السجل بعد ربط نظام الاشتراكات والمدفوعات." : "There are no payments to display. History will appear after subscriptions and payments are connected."}</p>
        </article>
      </section>
    </main>
  );
}
