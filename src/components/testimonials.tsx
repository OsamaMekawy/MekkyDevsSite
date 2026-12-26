import { courses, testimonials } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { initials } from "@/lib/format";
import { QuoteIcon, StarIcon } from "./icons";
import { SectionHeading } from "./section-heading";

export function Testimonials({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="testimonials" className="relative isolate overflow-hidden bg-brand-950 py-20 sm:py-24">
      <div className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div className="absolute start-0 top-0 -z-10 size-96 rounded-full bg-brand-600/25 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading dark eyebrow={dict.testimonials.eyebrow} title={dict.testimonials.title} />
        <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
          {testimonials.map((item) => {
            const course = courses.find((c) => c.slug === item.courseSlug);
            return (
              <figure
                key={item.name.en}
                className="mb-5 break-inside-avoid rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-400" aria-label={`${item.rating}/5`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <StarIcon key={i} className={`size-4 ${i < item.rating ? "" : "opacity-25"}`} />
                    ))}
                  </div>
                  <QuoteIcon className="size-7 text-brand-400/40 rtl:-scale-x-100" />
                </div>
                <blockquote className="leading-relaxed text-slate-200">{item.quote[lang]}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">
                    {initials(item.name[lang])}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-white">{item.name[lang]}</p>
                    <p className="truncate text-sm text-slate-400">
                      {item.role[lang]}
                      {course && <> · {course.title[lang]}</>}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
