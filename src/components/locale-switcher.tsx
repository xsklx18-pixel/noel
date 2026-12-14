"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ className }: { className?: string }) {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/20 bg-white/5 p-1 text-xs font-medium",
        className
      )}
      role="group"
      aria-label={t("switchTo")}
    >
      {(["en", "ru"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => router.replace(pathname, { locale: code })}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              active
                ? "bg-gold-sparkle text-midnight"
                : "text-cream/80 hover:text-cream"
            )}
            aria-pressed={active}
          >
            {t(code)}
          </button>
        );
      })}
    </div>
  );
}
