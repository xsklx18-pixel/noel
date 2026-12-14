import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { siteConfig } from "@/content/courses";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="night-sky text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold">Noel</p>
          <p className="mt-2 max-w-sm text-sm text-cream/70">{t("tagline")}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-sparkle">
              {t("contact")}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              <li>
                <a
                  className="hover:text-cream"
                  href={`mailto:${siteConfig.contactEmail}`}
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  className="hover:text-cream"
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("telegram")}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-sparkle">
              {t("legal")}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              <li>
                <Link href="/privacy" className="hover:text-cream">
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-cream">
                  {t("terms")}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-cream/55">
        {t("rights", { year })}
      </div>
    </footer>
  );
}
