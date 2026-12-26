import { courses } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { CourseCard } from "./course-card";
import { SectionHeading } from "./section-heading";

export function Courses({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="courses" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={dict.courses.eyebrow} title={dict.courses.title} subtitle={dict.courses.subtitle} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} lang={lang} dict={dict} />
          ))}
        </div>
      </div>
    </section>
  );
}
