import { whatsappLink } from "@/lib/format";
import { WhatsAppIcon } from "./icons";

export function WhatsAppButton({ label, greeting }: { label: string; greeting: string }) {
  return (
    <a
      href={whatsappLink(greeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-emerald-900/30 transition hover:scale-105 hover:bg-[#1ebe5b] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]/50 sm:bottom-6 sm:end-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
      <WhatsAppIcon className="size-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-56 group-hover:pe-1 sm:inline">
        {label}
      </span>
    </a>
  );
}
