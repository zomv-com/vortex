"use client";

import { useLocale } from "next-intl";
import {
  Bot,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  LockKeyhole,
  Send,
  CircleHelp,
  Store,
  ShoppingBag,
  WalletCards,
  ArrowLeftRight,
} from "lucide-react";

export default function AssistantPage() {
  const locale = useLocale();
  const ar = locale === "ar";

  const suggestions = ar
    ? [
        { icon: Store, title: "التعرّف على السوق", description: "كيف أجد المنتجات والخدمات؟" },
        { icon: ShoppingBag, title: "الطلبات والشراء", description: "كيف تعمل عملية الشراء؟" },
        { icon: WalletCards, title: "الدفع والمحفظة", description: "معلومات عن طرق الدفع." },
        { icon: ArrowLeftRight, title: "التداول والشعبية", description: "التعرّف على قسم PUBG." },
      ]
    : [
        { icon: Store, title: "Explore the marketplace", description: "How do I find products and services?" },
        { icon: ShoppingBag, title: "Orders and purchases", description: "How does purchasing work?" },
        { icon: WalletCards, title: "Payments and wallet", description: "Learn about payment methods." },
        { icon: ArrowLeftRight, title: "PUBG trading", description: "Explore the PUBG section." },
      ];

  return (
    <main dir={ar ? "rtl" : "ltr"} className="mx-auto flex w-full min-w-0 max-w-[1500px] flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <Bot className="size-6" />
          </div>
          <div className="min-w-0 space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">
              {ar ? "المساعد الذكي" : "AI Assistant"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {ar ? "مساعدك داخل عالم VORTEX" : "Your assistant inside the VORTEX ecosystem"}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
          <span className="size-1.5 rounded-full bg-amber-500" />
          {ar ? "بيتا" : "Beta"}
        </span>
      </header>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_290px]">
        <section className="flex min-h-[620px] min-w-0 flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm vortex-glass-card">
          <div className="flex items-center justify-between gap-3 border-b border-border/70 px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{ar ? "محادثة جديدة" : "New conversation"}</p>
                <p className="text-xs text-muted-foreground">{ar ? "مساعد VORTEX" : "VORTEX Assistant"}</p>
              </div>
            </div>
            <span className="rounded-md bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              {ar ? "غير متصل" : "Offline"}
            </span>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-8">
            <div className="relative mb-6">
              <div className="flex size-20 items-center justify-center rounded-[26px] border border-primary/15 bg-primary/10 text-primary">
                <Bot className="size-10" strokeWidth={1.6} />
              </div>
              <span className="absolute -bottom-2 -end-2 flex size-8 items-center justify-center rounded-xl border border-border bg-card text-primary shadow-sm">
                <Sparkles className="size-4" />
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              WELCOME VORTEX
            </h2>

            <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              {suggestions.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex min-w-0 items-start gap-3 rounded-xl border border-border/70 bg-background/60 p-3.5 vortex-glass-card text-start">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <Icon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border/70 bg-muted/20 p-3 sm:p-4">
            <div className="flex items-end gap-2 rounded-xl border border-border bg-background p-2 opacity-75">
              <textarea
                disabled
                rows={1}
                aria-label={ar ? "اكتب رسالتك" : "Write your message"}
                placeholder={ar ? "اكتب سؤالك هنا..." : "Type your question here..."}
                className="max-h-28 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                disabled
                aria-label={ar ? "إرسال الرسالة" : "Send message"}
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground opacity-50"
              >
                <Send className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              {ar ? "سيتم تفعيل المحادثة بعد ربط المساعد بالـBackend." : "Chat will be enabled after the assistant is connected to the backend."}
            </p>
          </div>
        </section>

        <aside className="flex min-w-0 flex-col gap-4">
          <section className="rounded-2xl border border-border/70 bg-card p-4 shadow-sm vortex-glass-card">
            <div className="mb-4 flex items-center gap-2">
              <CircleHelp className="size-4 text-primary" />
              <h2 className="text-sm font-semibold">{ar ? "كيف يمكنه مساعدتك؟" : "How can it help?"}</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{ar ? "إرشادات المنصة" : "Platform guidance"}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{ar ? "شرح الأقسام وطريقة الاستخدام." : "Understand sections and how to use them."}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Store className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{ar ? "السوق والخدمات" : "Marketplace and services"}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{ar ? "المساعدة في فهم المنتجات والخدمات." : "Learn about products and services."}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">{ar ? "مساعدة آمنة" : "Safe assistance"}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{ar ? "إجابات ضمن نطاق VORTEX وصلاحيات حسابك." : "Answers within VORTEX and your account permissions."}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border/70 bg-card p-4 shadow-sm vortex-glass-card">
            <div className="mb-3 flex items-center gap-2">
              <LockKeyhole className="size-4 text-primary" />
              <h2 className="text-sm font-semibold">{ar ? "الخصوصية والحماية" : "Privacy and security"}</h2>
            </div>
            <p className="text-xs leading-6 text-muted-foreground">
              {ar
                ? "سيتم تصميم صلاحيات المساعد بحيث لا يتمكن المستخدم من الوصول إلى بيانات حسابات أخرى أو المعلومات الإدارية الخاصة."
                : "Assistant permissions will prevent users from accessing other accounts or private administrative information."}
            </p>
          </section>

          <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-4 vortex-glass-card">
            <p className="text-xs font-semibold text-muted-foreground">
              {ar ? "حالة التطوير" : "Development status"}
            </p>
            <p className="mt-2 text-sm font-medium">
              {ar ? "واجهة المساعد قيد التجهيز" : "Assistant interface in progress"}
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {ar ? "الاتصال الذكي سيُضاف في مرحلة الـBackend." : "AI integration will be added during the backend phase."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
