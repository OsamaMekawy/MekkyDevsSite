import { Suspense } from "react";
import { academy, courses } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { whatsappLink } from "@/lib/format";
import { CheckIcon, WhatsAppIcon } from "./icons";
import { RegisterForm, RegisterFormWithParams } from "./register-form";

export function RegisterSection({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.register;
  const courseOptions = courses.map((c) => ({ slug: c.slug, title: c.title[lang] }));
  const formProps = { lang, t, formatLabels: dict.courses.format, courseOptions };

  return (
    <section id="register" className="relative isolate overflow-hidden bg-linear-to-br from-brand-700 via-brand-600 to-brand-800 py-20 sm:py-24">
      <div className="bg-grid absolute inset-0 -z-10 opacity-40" />
      <div className="absolute -end-20 -top-20 -z-10 size-96 rounded-full bg-accent-400/25 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.25fr]">
        <div className="text-white">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent-300">{t.eyebrow}</p>
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-100">{t.subtitle}</p>
          <ul className="mt-8 space-y-3">
            {t.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 font-medium">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15">
                  <CheckIcon className="size-4 text-accent-300" />
                </span>
                {perk}
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink(dict.contact.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-3 font-semibold backdrop-blur transition hover:bg-white/20"
          >
            <WhatsAppIcon className="size-5 text-[#25D366]" />
            <span>{dict.contact.whatsapp}</span>
            <span className="hidden text-brand-200 sm:inline" dir="ltr">
              {academy.phone}
            </span>
          </a>
        </div>
        <Suspense fallback={<RegisterForm {...formProps} />}>
          <RegisterFormWithParams {...formProps} />
        </Suspense>
      </div>
    </section>
  );
}
