"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { CloseIcon, GlobeIcon, LogoMark, MenuIcon } from "./icons";

type Props = {
  lang: Locale;
  brand: string;
  nav: Dictionary["nav"];
  langToggle: Dictionary["langToggle"];
};

export function Navbar({ lang, brand, nav, langToggle }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const otherLang: Locale = lang === "ar" ? "en" : "ar";
  const switchHref = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${otherLang}`) || `/${otherLang}`;

  const links = [
    { href: `/${lang}#courses`, label: nav.courses },
    { href: `/${lang}#instructors`, label: nav.instructors },
    { href: `/${lang}#testimonials`, label: nav.testimonials },
    { href: `/${lang}#faq`, label: nav.faq },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        open
          ? "border-b border-white/10 bg-brand-950 shadow-lg shadow-black/20"
          : scrolled
          ? "border-b border-white/10 bg-brand-950/85 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={`/${lang}`} className="flex items-center gap-2.5 text-white">
          <LogoMark className="size-8" />
          <span className="text-lg font-bold tracking-tight" dir="ltr">
            {brand}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={otherLang}
            aria-label={langToggle.aria}
            className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
          >
            <GlobeIcon className="size-4" />
            <span className="hidden sm:inline">{langToggle.label}</span>
            <span className="sm:hidden">{langToggle.short}</span>
          </Link>
          <Link
            href={`/${lang}#register`}
            className="hidden rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400 sm:inline-block"
          >
            {nav.register}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
            className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 px-4 pb-5 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={`/${lang}#register`}
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-xl bg-brand-500 px-4 py-3 text-center font-semibold text-white"
          >
            {nav.register}
          </Link>
        </div>
      )}
    </header>
  );
}
