import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { academy } from "@/content/site";
import { dirOf, hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import "../globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const title = `${academy.name[lang]} | ${academy.tagline[lang]}`;
  return {
    title: { default: title, template: `%s | ${academy.name[lang]}` },
    description: academy.description[lang],
    alternates: { languages: { ar: "/ar", en: "/en" } },
    openGraph: { title, description: academy.description[lang], locale: lang === "ar" ? "ar_EG" : "en_US", type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#0b0a1f" };

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} dir={dirOf(lang)} className={`${cairo.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand-700"
        >
          {lang === "ar" ? "انتقل للمحتوى" : "Skip to content"}
        </a>
        <Navbar lang={lang} brand={academy.name.en} nav={dict.nav} langToggle={dict.langToggle} />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={dict} />
        <WhatsAppButton label={dict.contact.whatsapp} greeting={dict.contact.whatsappGreeting} />
      </body>
    </html>
  );
}
