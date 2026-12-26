import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-brand-950 px-4 pt-16 text-center text-white">
      <div>
        <p className="text-7xl font-black text-brand-400">404</p>
        <h1 className="mt-4 text-2xl font-bold">الصفحة مش موجودة · Page not found</h1>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/ar" className="rounded-xl bg-brand-500 px-5 py-3 font-semibold hover:bg-brand-400">
            الرئيسية
          </Link>
          <Link href="/en" className="rounded-xl border border-white/20 px-5 py-3 font-semibold hover:bg-white/10">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
