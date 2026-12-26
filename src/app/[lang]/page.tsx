import { notFound } from "next/navigation";
import { Courses } from "@/components/courses";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { Instructors } from "@/components/instructors";
import { RegisterSection } from "@/components/register-section";
import { Testimonials } from "@/components/testimonials";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <Features dict={dict} />
      <Courses lang={lang} dict={dict} />
      <Instructors lang={lang} dict={dict} />
      <Testimonials lang={lang} dict={dict} />
      <Faq lang={lang} dict={dict} />
      <RegisterSection lang={lang} dict={dict} />
    </>
  );
}
