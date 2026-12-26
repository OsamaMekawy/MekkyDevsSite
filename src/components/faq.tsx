import { faqs } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { SectionHeading } from "./section-heading";

export function Faq({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={dict.faq.eyebrow} title={dict.faq.title} />
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <details
              key={item.q.en}
              open={i === 0}
              className="group rounded-2xl border border-slate-200 bg-slate-50/60 px-5 transition open:border-brand-200 open:bg-white open:shadow-lg open:shadow-brand-500/5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                {item.q[lang]}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-xl leading-none text-brand-600 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-slate-600">{item.a[lang]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
