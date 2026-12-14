"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { BrandLogo } from "@/components/brand-logo";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const leftLinks = LINKS.slice(0, 3);
  const rightLinks = LINKS.slice(3);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-12 transition-[background-color,backdrop-filter] duration-300",
        scrolled || open
          ? "bg-apple-black/80 backdrop-blur-[20px] backdrop-saturate-150"
          : "bg-apple-black/72 backdrop-blur-[20px] backdrop-saturate-150"
      )}
    >
      {/* Desktop: Apple-style centered logo with flanking links */}
      <div className="mx-auto hidden h-full max-w-[1020px] items-center justify-between gap-4 px-5 sm:px-6 lg:flex">
        <nav className="flex flex-1 items-center justify-end gap-7 text-[12px] text-white/80">
          {leftLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="transition-opacity hover:text-white"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <Link
          href="/"
          className="mx-5 flex shrink-0 items-center justify-center"
          aria-label="Noel International Language School — Home"
        >
          <BrandLogo size={36} className="h-9 w-9" />
        </Link>

        <div className="flex flex-1 items-center justify-start gap-7 text-[12px] text-white/80">
          <nav className="flex items-center gap-7">
            {rightLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="transition-opacity hover:text-white"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-5">
            <LocaleSwitcher />
            <a href="/#trial" className="text-white/80 hover:text-white">
              {t("bookTrial")}
            </a>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="mx-auto flex h-full max-w-[980px] items-center justify-between px-5 sm:px-6 lg:hidden">
        <span className="w-8" aria-hidden />
        <Link
          href="/"
          className="flex items-center justify-center"
          aria-label="Noel International Language School — Home"
        >
          <BrandLogo size={34} className="h-[34px] w-[34px]" />
        </Link>
        <button
          type="button"
          className="p-1 text-white"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-white/10 bg-apple-black/95 px-5 py-5 backdrop-blur-xl lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col gap-4 text-[14px] text-white/90">
          {LINKS.map((link) => (
            <a key={link.key} href={link.href} onClick={() => setOpen(false)}>
              {t(link.key)}
            </a>
          ))}
          <a href="/#trial" onClick={() => setOpen(false)}>
            {t("bookTrial")}
          </a>
        </nav>
        <div className="mt-5">
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
