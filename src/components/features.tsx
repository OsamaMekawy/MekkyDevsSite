import type { Dictionary } from "@/i18n/dictionary";
import { ChatIcon, CodeIcon, RocketIcon, UsersIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const featureIcons = [CodeIcon, UsersIcon, ChatIcon, RocketIcon];

export function Features({ dict }: { dict: Dictionary }) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={dict.features.eyebrow} title={dict.features.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.features.items.map((item, i) => {
            const Icon = featureIcons[i % featureIcons.length];
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-brand-500/5"
              >
                <span className="mb-5 grid size-12 place-items-center rounded-xl bg-brand-500/10 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="leading-relaxed text-slate-600">{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
