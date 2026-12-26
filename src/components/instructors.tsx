import Image from "next/image";
import { instructors } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { initials } from "@/lib/format";
import { SectionHeading } from "./section-heading";

const gradients = [
  "from-brand-500 to-accent-400",
  "from-sky-500 to-brand-500",
  "from-fuchsia-500 to-brand-500",
];

export function Instructors({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="instructors" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={dict.instructors.eyebrow} title={dict.instructors.title} />
        <div className="grid gap-6 md:grid-cols-3">
          {instructors.map((person, i) => (
            <article
              key={person.name.en}
              className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/5"
            >
              <div className={`mb-5 rounded-full bg-linear-to-br p-1 ${gradients[i % gradients.length]}`}>
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={person.name[lang]}
                    width={112}
                    height={112}
                    className="size-28 rounded-full border-4 border-white object-cover"
                  />
                ) : (
                  <span className="grid size-28 place-items-center rounded-full border-4 border-white bg-slate-900 text-3xl font-black text-white">
                    {initials(person.name[lang])}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{person.name[lang]}</h3>
              <p className="mt-1 font-semibold text-brand-600">{person.role[lang]}</p>
              <p className="mt-4 leading-relaxed text-slate-600">{person.bio[lang]}</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-1.5" dir="ltr">
                {person.skills.map((skill) => (
                  <li key={skill} className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                    {skill}
                  </li>
                ))}
              </ul>
              {person.links && (
                <div className="mt-5 flex gap-3 text-sm font-semibold" dir="ltr">
                  {Object.entries(person.links).map(([key, href]) => (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="capitalize text-slate-500 transition hover:text-brand-600"
                    >
                      {key === "github" ? "GitHub" : key === "linkedin" ? "LinkedIn" : key === "youtube" ? "YouTube" : key}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
