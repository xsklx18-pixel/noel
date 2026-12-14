import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { siteConfig } from "@/content/courses";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-apple-gray text-apple-muted">
      <div className="mx-auto max-w-[980px] px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-10 border-b border-black/[0.08] pb-10 md:flex-row md:justify-between">
          <div>
            <p className="text-[21px] font-semibold tracking-[-0.02em] text-apple-black">
              Noel
            </p>
            <p className="mt-3 max-w-sm text-[14px] leading-snug">{t("tagline")}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-[12px] sm:gap-16">
            <div>
              <p className="mb-3 font-semibold text-apple-black">{t("contact")}</p>
              <ul className="space-y-2">
                <li>
                  <a
                    className="hover:underline"
                    href={`mailto:${siteConfig.contactEmail}`}
                  >
                    {siteConfig.contactEmail}
                  </a>
                </li>
                <li>
                  <a
                    className="hover:underline"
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
              <p className="mb-3 font-semibold text-apple-black">{t("legal")}</p>
              <ul className="space-y-2">
                <li>
                  <Link href="/privacy" className="hover:underline">
                    {t("privacy")}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:underline">
                    {t("terms")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <p className="pt-6 text-[12px]">{t("rights", { year })}</p>
      </div>
    </footer>
  );
}
