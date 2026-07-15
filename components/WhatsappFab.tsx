import { WhatsappIcon } from "./WhatsappIcon";
import type { Locale, Dictionary } from "@/lib/i18n";
import { genericWhatsappUrl } from "@/lib/whatsapp";

export function WhatsappFab({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <a
      href={genericWhatsappUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-[22px] bottom-[22px] z-[60] inline-flex items-center gap-[10px] rounded-full bg-[#EEF7F0] border border-[#D0E6D8] px-5 py-[14px] text-[0.92rem] font-bold text-[#1D7D3E] shadow-fab transition-transform duration-200 hover:-translate-y-[3px] hover:shadow-lg max-[640px]:p-[15px]"
    >
      <WhatsappIcon className="h-[19px] w-[19px]" />
      <span className="max-[640px]:hidden">{dict.nav.fale}</span>
    </a>
  );
}
