"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({
  className,
  dark = true,
}: {
  className?: string;
  dark?: boolean;
}) {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn("inline-flex items-center gap-1 text-[12px]", className)}
      role="group"
      aria-label={t("switchTo")}
    >
      {(["en", "ru"] as const).map((code, index) => {
        const active = locale === code;
        return (
          <span key={code} className="inline-flex items-center gap-1">
            {index > 0 ? (
              <span className={dark ? "text-white/30" : "text-apple-muted/50"}>/</span>
            ) : null}
            <button
              type="button"
              onClick={() => router.replace(pathname, { locale: code })}
              className={cn(
                "px-0.5 transition-opacity",
                dark
                  ? active
                    ? "text-white"
                    : "text-white/55 hover:text-white"
                  : active
                    ? "text-apple-black"
                    : "text-apple-muted hover:text-apple-black"
              )}
              aria-pressed={active}
            >
              {t(code)}
            </button>
          </span>
        );
      })}
    </div>
  );
}
