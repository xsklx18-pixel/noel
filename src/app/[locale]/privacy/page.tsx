import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { siteConfig } from "@/content/courses";
import { SiteFooter } from "@/components/site-footer";
import { BrandLogo } from "@/components/brand-logo";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }> | { locale: string };
}) {
  const { locale } = await Promise.resolve(params);
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const tf = await getTranslations("footer");

  return (
    <>
      <header className="bg-apple-black px-6 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-[680px] justify-center">
          <Link
            href="/"
            aria-label="Noel International Language School — Home"
            className="inline-flex"
          >
            <BrandLogo size={48} className="h-12 w-12" />
          </Link>
        </div>
      </header>
      <main className="section-pad mx-auto max-w-[680px] section-white">
        <h1 className="text-[40px] font-semibold tracking-[-0.025em] text-apple-black sm:text-[48px]">
          {t("title")}
        </h1>
        <p className="mt-3 text-[14px] text-apple-muted">{t("updated")}</p>
        <p className="mt-10 text-[17px] leading-relaxed text-apple-black/80">
          {t("body", { email: siteConfig.contactEmail })}
        </p>
        <p className="mt-12">
          <Link href="/" className="link-blue inline-flex items-center gap-1">
            ← {tf("backHome")}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
