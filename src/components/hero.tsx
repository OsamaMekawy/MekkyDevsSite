import Link from "next/link";
import { academy } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { ArrowIcon, CheckIcon, CodeIcon, RocketIcon } from "./icons";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 pb-20 pt-32 text-white sm:pb-28 sm:pt-40">
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 start-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl rtl:translate-x-1/2" />
      <div className="absolute -bottom-40 end-0 -z-10 size-[28rem] rounded-full bg-accent-500/15 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up text-center lg:text-start">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-400/10 px-4 py-1.5 text-sm font-semibold text-accent-300">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-accent-400" />
            </span>
            {dict.hero.badge}
          </p>
          <h1 className="text-4xl font-black leading-[1.25] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            <span className="text-gradient">{academy.name[lang]}</span>
            <span className="mt-2 block">{academy.tagline[lang]}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300 lg:mx-0">
            {academy.description[lang]}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href={`/${lang}#register`}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-brand-500/30 transition hover:bg-brand-400"
            >
              {dict.hero.primaryCta}
              <ArrowIcon className="size-5 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              href={`/${lang}#courses`}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-bold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              {dict.hero.secondaryCta}
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
            {academy.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-slate-400">{stat.label[lang]}</dt>
                <dd className="text-2xl font-extrabold text-white sm:text-3xl" dir="ltr">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <CodeCard />
      </div>
    </section>
  );
}

function CodeCard() {
  return (
    <div className="relative mx-auto hidden w-full max-w-md lg:block" dir="ltr">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-linear-to-br from-brand-500/40 to-accent-500/20 blur-2xl" />
      <div className="animate-float overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-red-400/80" />
          <span className="size-3 rounded-full bg-amber-400/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
          <span className="ms-3 text-xs text-slate-400">your-career.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-slate-300">
          <code>
            <span className="text-brand-300">const</span> <span className="text-sky-300">student</span> = {"{"}
            {"\n"}  name: <span className="text-accent-300">&quot;You&quot;</span>,
            {"\n"}  academy: <span className="text-accent-300">&quot;MekkyDevs&quot;</span>,
            {"\n"}  skills: [<span className="text-accent-300">&quot;React&quot;</span>, <span className="text-accent-300">&quot;Node&quot;</span>],
            {"\n"}{"}"};
            {"\n\n"}
            <span className="text-brand-300">await</span> <span className="text-sky-300">student</span>.
            <span className="text-amber-300">buildProjects</span>(<span className="text-orange-300">4</span>);
            {"\n"}
            <span className="text-brand-300">await</span> <span className="text-sky-300">student</span>.
            <span className="text-amber-300">getHired</span>();
            {"\n"}
            <span className="text-slate-500">{"// 🚀 career.start()"}</span>
          </code>
        </pre>
      </div>
      <div className="absolute -top-5 start-8 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/95 px-3 py-2 text-sm font-semibold text-white shadow-xl">
        <span className="grid size-7 place-items-center rounded-lg bg-accent-400/20 text-accent-300">
          <CheckIcon className="size-4" />
        </span>
        Project deployed
      </div>
      <div className="absolute -bottom-6 -end-6 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/95 px-3 py-2 text-sm font-semibold text-white shadow-xl">
        <span className="grid size-7 place-items-center rounded-lg bg-brand-500/25 text-brand-300">
          <RocketIcon className="size-4" />
        </span>
        Offer received
      </div>
      <div className="absolute -top-6 end-10 grid size-12 place-items-center rounded-2xl bg-brand-500 text-white shadow-xl shadow-brand-500/40">
        <CodeIcon className="size-6" />
      </div>
    </div>
  );
}
