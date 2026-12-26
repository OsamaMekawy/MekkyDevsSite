import Link from "next/link";
import type { Course } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { formatPrice } from "@/lib/format";
import { ArrowIcon, CalendarIcon, ClockIcon, MonitorIcon, SignalIcon } from "./icons";

const levelStyles: Record<Course["level"], string> = {
  beginner: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  intermediate: "bg-sky-50 text-sky-700 ring-sky-600/20",
  advanced: "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-600/20",
};

export function CourseCard({ course, lang, dict }: { course: Course; lang: Locale; dict: Dictionary }) {
  const t = dict.courses;
  return (
    <article
      className={`relative flex flex-col rounded-2xl border bg-white p-6 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10 ${
        course.featured ? "border-brand-300 shadow-lg shadow-brand-500/10 ring-1 ring-brand-300" : "border-slate-200"
      }`}
    >
      {course.featured && (
        <span className="absolute -top-3 start-6 rounded-full bg-linear-to-l from-brand-600 to-brand-400 px-3 py-1 text-xs font-bold text-white shadow-md">
          {t.popular}
        </span>
      )}

      <div className="mb-4 flex items-center justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${levelStyles[course.level]}`}>
          <SignalIcon className="size-3.5" />
          {t.level[course.level]}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <MonitorIcon className="size-3.5" />
          {t.format[course.format]}
        </span>
      </div>

      <h3 className="text-xl font-bold leading-snug text-slate-900">
        <Link href={`/${lang}/courses/${course.slug}`} className="after:absolute after:inset-0 hover:text-brand-600">
          {course.title[lang]}
        </Link>
      </h3>
      <p className="mt-2 leading-relaxed text-slate-600">{course.summary[lang]}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
        {course.tags.map((tag) => (
          <li key={tag} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p className="flex items-center gap-2">
          <ClockIcon className="size-4 text-brand-500" />
          {t.weeks(course.durationWeeks)} · {t.sessions(course.sessionsPerWeek, course.hoursPerSession)}
        </p>
        <p className="flex items-center gap-2">
          <CalendarIcon className="size-4 text-brand-500" />
          {dict.courseDetail.nextStart}: {course.nextStart[lang]}
        </p>
      </div>

      <div className="flex-1" />
      <div className="mt-6 flex items-end justify-between gap-3 border-t border-slate-100 pt-5">
        <div>
          {course.oldPrice && (
            <p className="text-sm text-slate-400 line-through">{formatPrice(course.oldPrice, lang)}</p>
          )}
          <p className="text-2xl font-extrabold text-slate-900">{formatPrice(course.price, lang)}</p>
        </div>
        <div className="relative z-10 flex gap-2">
          <Link
            href={`/${lang}/courses/${course.slug}`}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-600"
          >
            {t.details}
          </Link>
          <Link
            href={`/${lang}?course=${course.slug}#register`}
            className="group inline-flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            {t.book}
            <ArrowIcon className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </article>
  );
}
