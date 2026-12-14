"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "@/components/locale-switcher";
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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-12 transition-[background-color,backdrop-filter] duration-300",
        scrolled || open
          ? "bg-apple-black/80 backdrop-blur-[20px] backdrop-saturate-150"
          : "bg-apple-black/72 backdrop-blur-[20px] backdrop-saturate-150"
      )}
    >
      <div className="mx-auto flex h-full max-w-[980px] items-center justify-between px-5 sm:px-6">
        <Link
          href="/"
          className="text-[19px] font-semibold tracking-[-0.02em] text-white"
        >
          Noel
        </Link>

        <nav className="hidden items-center gap-8 text-[12px] text-white/80 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="transition-opacity hover:opacity-100 hover:text-white"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LocaleSwitcher />
          <a href="/#trial" className="text-[12px] text-white/80 hover:text-white">
            {t("bookTrial")}
          </a>
        </div>

        <button
          type="button"
          className="p-1 text-white lg:hidden"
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
