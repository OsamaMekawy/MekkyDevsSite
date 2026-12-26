import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course-card";
import {
  ArrowIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MonitorIcon,
  SignalIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { RegisterSection } from "@/components/register-section";
import { courses } from "@/content/site";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { formatPrice, whatsappLink } from "@/lib/format";

export function generateStaticParams() {
  return locales.flatMap((lang) => courses.map((course) => ({ lang, slug: course.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/courses/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!hasLocale(lang) || !course) return {};
  return { title: course.title[lang], description: course.summary[lang] };
}

export default async function CoursePage({ params }: PageProps<"/[lang]/courses/[slug]">) {
  const { lang, slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!hasLocale(lang) || !course) notFound();
  const dict = getDictionary(lang);
  const t = dict.courseDetail;
  const others = courses.filter((c) => c.slug !== course.slug).slice(0, 3);

  const facts = [
    { icon: ClockIcon, label: t.duration, value: dict.courses.weeks(course.durationWeeks) },
    { icon: CalendarIcon, label: t.schedule, value: dict.courses.sessions(course.sessionsPerWeek, course.hoursPerSession) },
    { icon: SignalIcon, label: t.level, value: dict.courses.level[course.level] },
    { icon: MonitorIcon, label: t.format, value: dict.courses.format[course.format] },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-950 pb-16 pt-28 text-white sm:pt-32">
        <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -top-40 end-0 -z-10 size-[30rem] rounded-full bg-brand-600/30 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href={`/${lang}#courses`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            <ArrowIcon className="size-4 rotate-180 rtl:rotate-0" />
            {t.back}
          </Link>
          <div className="flex flex-wrap gap-2" dir="ltr">
            {course.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-slate-200">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">{course.title[lang]}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{course.summary[lang]}</p>
          <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <dt className="flex items-center gap-2 text-sm text-slate-400">
                  <Icon className="size-4 text-accent-400" />
                  {label}
                </dt>
                <dd className="mt-1.5 font-bold text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-12">
            <div>
              <h2 className="mb-4 text-2xl font-extrabold text-slate-900">{t.overview}</h2>
              <p className="text-lg leading-relaxed text-slate-600">{course.description[lang]}</p>
            </div>

            <div>
              <h2 className="mb-5 text-2xl font-extrabold text-slate-900">{t.outcomes}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <li key={outcome.en} className="flex gap-3 rounded-xl bg-slate-50 p-4 text-slate-700">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {outcome[lang]}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-5 text-2xl font-extrabold text-slate-900">{t.syllabus}</h2>
              <ol className="relative space-y-4 border-s-2 border-brand-100 ps-6">
                {course.syllabus.map((module, i) => (
                  <li key={module.title.en} className="relative">
                    <span className="absolute -start-[2.15rem] top-1 grid size-6 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                      {t.module} {i + 1}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">{module.title[lang]}</h3>
                    <p className="mt-1 text-slate-600">{module.topics[lang]}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="mb-3 text-2xl font-extrabold text-slate-900">{t.prerequisites}</h2>
              <p className="text-lg text-slate-600">{course.prerequisites[lang]}</p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-brand-500/5">
              <p className="text-sm font-semibold text-slate-500">{t.price}</p>
              <div className="mt-1 flex items-baseline gap-3">
                <p className="text-3xl font-black text-slate-900">{formatPrice(course.price, lang)}</p>
                {course.oldPrice && (
                  <p className="text-slate-400 line-through">{formatPrice(course.oldPrice, lang)}</p>
                )}
              </div>
              <p className="mt-1 text-sm font-medium text-emerald-600">{t.installments}</p>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-brand-50 p-3 text-sm text-brand-800">
                <CalendarIcon className="size-4 shrink-0" />
                <span>
                  {t.nextStart}: <strong>{course.nextStart[lang]}</strong>
                </span>
              </div>
              <Link
                href={`/${lang}/courses/${course.slug}?course=${course.slug}#register`}
                className="mt-5 block rounded-xl bg-brand-500 px-5 py-3.5 text-center font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
              >
                {t.bookNow}
              </Link>
              <a
                href={whatsappLink(`${dict.register.whatsappIntro} ${course.title[lang]}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:border-[#25D366] hover:text-[#128C7E]"
              >
                <WhatsAppIcon className="size-5 text-[#25D366]" />
                {t.askWhatsapp}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <RegisterSection lang={lang} dict={dict} />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-extrabold text-slate-900">{t.otherCourses}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <CourseCard key={other.slug} course={other} lang={lang} dict={dict} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
