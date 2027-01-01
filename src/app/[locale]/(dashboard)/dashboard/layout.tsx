import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { routing } from "@/i18n/routing";
import { AppSidebar } from "./_components/sidebar/app-sidebar";
import { DashboardHeader } from "./_components/header/dashboard-header";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function DashboardLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const direction = locale === "ar" ? "rtl" : "ltr";
  const sidebarSide = locale === "ar" ? "right" : "left";

  return (
    <SidebarProvider>
      <div dir={direction} className="flex min-h-svh w-full">
        <Suspense fallback={null}><AppSidebar side={sidebarSide} direction={direction} /></Suspense>
        <SidebarInset>
          <Suspense fallback={null}><DashboardHeader /></Suspense>
          <main data-vortex-dashboard-main className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
