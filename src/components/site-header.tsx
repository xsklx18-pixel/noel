"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/#how", key: "how" as const },
  { href: "/#courses", key: "courses" as const },
  { href: "/#teachers", key: "teachers" as const },
  { href: "/#schedule", key: "schedule" as const },
  { href: "/#pricing", key: "pricing" as const },
  { href: "/#faq", key: "faq" as const },
];

export function SiteHeader() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-2xl font-semibold tracking-wide text-cream"
        >
          Noel
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-cream/80 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="transition-colors hover:text-cream"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LocaleSwitcher />
          <Button
            asChild
            className="bg-gold-sparkle text-midnight hover:bg-gold-sparkle/90 hover:shadow-glow-gold"
          >
            <a href="/#trial">{t("bookTrial")}</a>
          </Button>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-cream lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-white/10 bg-midnight/95 px-4 py-4 backdrop-blur lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col gap-3 text-sm text-cream/90">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-1"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>
        <div className="mt-4 flex items-center justify-between gap-3">
          <LocaleSwitcher />
          <Button
            asChild
            className="bg-gold-sparkle text-midnight hover:bg-gold-sparkle/90"
          >
            <a href="/#trial" onClick={() => setOpen(false)}>
              {t("bookTrial")}
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
