import { useTranslations } from "next-intl";
import Link from "next/link";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#101114] px-6 text-center text-white">
      <div className="mb-8 text-sm font-bold tracking-[0.35em] text-[#A40018]">
        VORTEX
      </div>

      <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#F5C542]">
        {t("eyebrow")}
      </p>

      <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
        {t("title")}
      </h1>

      <p className="mt-6 max-w-xl text-base leading-8 text-[#A7A9B0]">
        {t("description")}
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <button className="bg-[#A40018] px-7 py-4 text-sm font-bold">
          {t("explore")}
        </button>

        <button className="border border-[#A7A9B0]/40 px-7 py-4 text-sm font-bold">
          {t("community")}
        </button>
      </div>

      <div className="mt-12 flex gap-5 text-sm text-[#A7A9B0]">
        <Link href="/en">English</Link>
        <Link href="/ar">العربية</Link>
      </div>
    </main>
  );
}
