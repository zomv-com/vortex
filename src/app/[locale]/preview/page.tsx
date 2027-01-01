import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { ThemePresetSwitcher } from "@/components/theme/theme-preset-switcher";

export default function PreviewPage() {
  const t = useTranslations("Preview");

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
          <div>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground">
              VORTEX / DESIGN SYSTEM
            </p>
            <h1 className="mt-2 text-2xl font-bold">{t("title")}</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{t("theme")}</span>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-10 px-5 py-8">
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold">{t("appearance")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("appearanceDescription")}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <ThemePresetSwitcher />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">{t("buttons")}</h2>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-5">
            <Button>{t("primary")}</Button>
            <Button variant="secondary">{t("secondary")}</Button>
            <Button variant="outline">{t("outline")}</Button>
            <Button variant="ghost">{t("ghost")}</Button>
            <Button variant="destructive">{t("destructive")}</Button>
            <Button variant="link">{t("link")}</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">{t("cards")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <p className="text-sm text-muted-foreground">{t("sampleLabel")}</p>
              <h3 className="mt-2 text-xl font-bold">{t("sampleTitle")}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {t("sampleDescription")}
              </p>
              <Button className="mt-5">{t("action")}</Button>
            </article>

            <article className="rounded-xl border border-border bg-muted p-5">
              <p className="text-sm text-muted-foreground">{t("mutedLabel")}</p>
              <h3 className="mt-2 text-xl font-bold">{t("mutedTitle")}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {t("mutedDescription")}
              </p>
            </article>

            <article className="rounded-xl border border-primary bg-primary p-5 text-primary-foreground">
              <p className="text-sm opacity-80">{t("primaryLabel")}</p>
              <h3 className="mt-2 text-xl font-bold">{t("primaryTitle")}</h3>
              <p className="mt-3 text-sm leading-7 opacity-80">
                {t("primaryDescription")}
              </p>
            </article>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">{t("colors")}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["background", "bg-background", "text-foreground"],
              ["foreground", "bg-foreground", "text-background"],
              ["primaryColor", "bg-primary", "text-primary-foreground"],
              ["secondaryColor", "bg-secondary", "text-secondary-foreground"],
              ["mutedColor", "bg-muted", "text-muted-foreground"],
              ["accentColor", "bg-accent", "text-accent-foreground"],
              ["cardColor", "bg-card", "text-card-foreground"],
              ["destructiveColor", "bg-destructive", "text-white"],
            ].map(([label, background, foreground]) => (
              <div
                key={label}
                className={`rounded-lg border border-border p-4 ${background} ${foreground}`}
              >
                <span className="text-sm font-medium">{t(label)}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-border pt-5 text-center text-xs text-muted-foreground">
          {t("footer")}
        </footer>
      </div>
    </main>
  );
}
