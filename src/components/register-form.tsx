"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { whatsappLink } from "@/lib/format";
import { CheckIcon, WhatsAppIcon } from "./icons";

type Props = {
  lang: Locale;
  preselect?: string | null;
  t: Dictionary["register"];
  formatLabels: Dictionary["courses"]["format"];
  courseOptions: { slug: string; title: string }[];
};

type Values = {
  name: string;
  phone: string;
  email: string;
  course: string;
  format: "online" | "offline";
  message: string;
  company: string;
};

type Errors = Partial<Record<"name" | "phone" | "email" | "course", string>>;

const NOT_SURE = "not-sure";

const empty: Values = { name: "", phone: "", email: "", course: "", format: "online", message: "", company: "" };

function validate(values: Values, t: Props["t"]): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = t.errors.name;
  if (!/^\+?[\d\s()-]{8,20}$/.test(values.phone.trim())) errors.phone = t.errors.phone;
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = t.errors.email;
  if (!values.course) errors.course = t.errors.course;
  return errors;
}

export function RegisterFormWithParams(props: Omit<Props, "preselect">) {
  const searchParams = useSearchParams();
  return <RegisterForm {...props} preselect={searchParams.get("course")} />;
}

export function RegisterForm({ lang, preselect, t, formatLabels, courseOptions }: Props) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const [appliedPreselect, setAppliedPreselect] = useState<string | null | undefined>();
  if (preselect !== appliedPreselect) {
    setAppliedPreselect(preselect);
    if (preselect && courseOptions.some((c) => c.slug === preselect)) {
      setValues((v) => ({ ...v, course: preselect }));
    }
  }

  const courseTitle =
    values.course === NOT_SURE ? t.notSure : courseOptions.find((c) => c.slug === values.course)?.title ?? "";

  const whatsappMessage = [
    `${t.whatsappIntro} ${courseTitle}`,
    `${t.name}: ${values.name}`,
    `${t.phone}: ${values.phone}`,
    values.email && `${t.email}: ${values.email}`,
    `${t.format}: ${formatLabels[values.format]}`,
    values.message && `${t.message}: ${values.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key as keyof Errors]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values, t);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`reg-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, courseTitle, locale: lang }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-2xl sm:p-10" role="status">
        <span className="mb-5 grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckIcon className="size-8" />
        </span>
        <h3 className="text-2xl font-extrabold text-slate-900">{t.successTitle}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-slate-600">{t.successBody}</p>
        <a
          href={whatsappLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-bold text-white transition hover:bg-[#1ebe5b]"
        >
          <WhatsAppIcon className="size-5" />
          {t.confirmWhatsapp}
        </a>
        <button
          type="button"
          onClick={() => {
            setValues(empty);
            setStatus("idle");
          }}
          className="mt-4 text-sm font-semibold text-slate-500 underline-offset-4 hover:text-brand-600 hover:underline"
        >
          {t.another}
        </button>
      </div>
    );
  }

  const field =
    "block w-full rounded-xl border bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";
  const fieldBorder = (key: keyof Errors) => (errors[key] ? "border-red-400" : "border-slate-200");

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="reg-name" label={t.name} error={errors.name}>
          <input
            id="reg-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder={t.namePh}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "reg-name-error" : undefined}
            className={`${field} ${fieldBorder("name")}`}
          />
        </Field>
        <Field id="reg-phone" label={t.phone} error={errors.phone}>
          <input
            id="reg-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder={t.phonePh}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "reg-phone-error" : undefined}
            className={`${field} ${fieldBorder("phone")} rtl:text-right`}
          />
        </Field>
        <Field id="reg-email" label={t.email} error={errors.email}>
          <input
            id="reg-email"
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder={t.emailPh}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "reg-email-error" : undefined}
            className={`${field} ${fieldBorder("email")} rtl:text-right`}
          />
        </Field>
        <Field id="reg-course" label={t.course} error={errors.course}>
          <select
            id="reg-course"
            name="course"
            value={values.course}
            onChange={(e) => update("course", e.target.value)}
            aria-invalid={!!errors.course}
            aria-describedby={errors.course ? "reg-course-error" : undefined}
            className={`${field} ${fieldBorder("course")} ${values.course ? "" : "text-slate-400"}`}
          >
            <option value="" disabled>
              {t.coursePh}
            </option>
            {courseOptions.map((c) => (
              <option key={c.slug} value={c.slug} className="text-slate-900">
                {c.title}
              </option>
            ))}
            <option value={NOT_SURE} className="text-slate-900">
              {t.notSure}
            </option>
          </select>
        </Field>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-semibold text-slate-700">{t.format}</legend>
        <div className="grid grid-cols-2 gap-3">
          {(["online", "offline"] as const).map((option) => (
            <label
              key={option}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                values.format === option
                  ? "border-brand-500 bg-brand-50 text-brand-700 ring-4 ring-brand-500/10"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="format"
                value={option}
                checked={values.format === option}
                onChange={() => update("format", option)}
                className="sr-only"
              />
              {formatLabels[option]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <Field id="reg-message" label={t.message}>
          <textarea
            id="reg-message"
            name="message"
            rows={3}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={t.messagePh}
            className={`${field} border-slate-200 resize-y`}
          />
        </Field>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="reg-company">Company</label>
        <input
          id="reg-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      {status === "error" && (
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4" role="alert">
          <p className="font-bold text-amber-900">{t.errorTitle}</p>
          <p className="mt-1 text-sm text-amber-800">{t.errorBody}</p>
          <a
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm font-bold text-white hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="size-4" />
            {t.sendWhatsapp}
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" && (
          <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        )}
        {status === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
