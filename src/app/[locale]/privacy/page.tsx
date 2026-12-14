import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { siteConfig } from "@/content/courses";
import { SiteFooter } from "@/components/site-footer";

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
      <header className="night-sky px-4 py-8 text-cream sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="font-display text-2xl font-semibold">
            Noel
          </Link>
        </div>
      </header>
      <main className="section-pad mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-semibold text-midnight">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-midnight/55">{t("updated")}</p>
        <p className="mt-8 text-base leading-relaxed text-midnight/80">
          {t("body", { email: siteConfig.contactEmail })}
        </p>
        <p className="mt-8">
          <Link href="/" className="text-violet-magic hover:underline">
            ← {tf("backHome")}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
