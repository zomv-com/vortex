import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic, Zain, Inter, Noto_Sans, Nunito_Sans, Figtree, Roboto, Raleway, DM_Sans, Public_Sans, Outfit, Inter_Tight, JetBrains_Mono, Noto_Serif, Roboto_Slab, Merriweather, Lora, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/lib/theme/theme-provider";
import { ThemeScript } from "@/components/theme/theme-script";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const interFont = Inter({ variable: "--font-inter", subsets: ["latin"] });
const notoSansFont = Noto_Sans({ variable: "--font-noto-sans", subsets: ["latin"] });
const nunitoSansFont = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"] });
const figtreeFont = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const robotoFont = Roboto({ variable: "--font-roboto", subsets: ["latin"] });
const ralewayFont = Raleway({ variable: "--font-raleway", subsets: ["latin"] });
const dmSansFont = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const publicSansFont = Public_Sans({ variable: "--font-public-sans", subsets: ["latin"] });
const outfitFont = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const interTightFont = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const jetBrainsMonoFont = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });
const notoSerifFont = Noto_Serif({ variable: "--font-noto-serif", subsets: ["latin"] });
const robotoSlabFont = Roboto_Slab({ variable: "--font-roboto-slab", subsets: ["latin"] });
const merriweatherFont = Merriweather({ variable: "--font-merriweather", subsets: ["latin"] });
const loraFont = Lora({ variable: "--font-lora", subsets: ["latin"] });
const playfairDisplayFont = Playfair_Display({ variable: "--font-playfair-display", subsets: ["latin"] });

const arabicFont = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
});

const zainFont = Zain({
  variable: "--font-zain",
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VORTEX | Gaming Marketplace",
  description: "Discover games and digital products on VORTEX.",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      suppressHydrationWarning
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${geistSans.variable} ${geistMono.variable} ${arabicFont.variable} ${zainFont.variable} ${interFont.variable} ${notoSansFont.variable} ${nunitoSansFont.variable} ${figtreeFont.variable} ${robotoFont.variable} ${ralewayFont.variable} ${dmSansFont.variable} ${publicSansFont.variable} ${outfitFont.variable} ${interTightFont.variable} ${jetBrainsMonoFont.variable} ${notoSerifFont.variable} ${robotoSlabFont.variable} ${merriweatherFont.variable} ${loraFont.variable} ${playfairDisplayFont.variable} h-full antialiased`}
    >
                  <body className="min-h-full flex flex-col">
        <ThemeScript />


        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
