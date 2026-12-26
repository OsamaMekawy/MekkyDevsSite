import Link from "next/link";
import { academy, courses } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { whatsappLink } from "@/lib/format";
import { ClockIcon, LogoMark, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const socials = Object.entries(academy.social).filter(([, href]) => href);
  return (
    <footer className="bg-brand-950 text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href={`/${lang}`} className="flex items-center gap-2.5 text-white">
            <LogoMark className="size-8" />
            <span className="text-lg font-bold" dir="ltr">
              {academy.name.en}
            </span>
          </Link>
          <p className="mt-4 max-w-sm leading-relaxed">{academy.description[lang]}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {socials.map(([key, href]) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 px-3 py-1.5 text-sm capitalize text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                {key}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">{dict.footer.links}</h3>
          <ul className="space-y-2.5">
            {courses.slice(0, 5).map((course) => (
              <li key={course.slug}>
                <Link href={`/${lang}/courses/${course.slug}`} className="transition hover:text-white">
                  {course.title[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">{dict.footer.contact}</h3>
          <ul className="space-y-3">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 transition hover:text-white">
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                <span dir="ltr">{academy.phone}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${academy.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 transition hover:text-white">
                <PhoneIcon className="size-4" />
                <span dir="ltr">{academy.phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${academy.email}`} className="flex items-center gap-2.5 transition hover:text-white">
                <MailIcon className="size-4" />
                {academy.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <PinIcon className="size-4" />
              {academy.address[lang]}
            </li>
            <li className="flex items-center gap-2.5">
              <ClockIcon className="size-4" />
              {academy.workingHours[lang]}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm">
        © {academy.name[lang]} — {academy.founder[lang]}. {dict.footer.rights}
      </div>
    </footer>
  );
}
