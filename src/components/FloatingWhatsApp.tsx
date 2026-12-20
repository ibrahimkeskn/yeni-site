import { MessageCircle } from 'lucide-react';
import { SITE_INFO } from '../data/catalog';

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_INFO.whatsappDefaultMsg}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile fiyat sor"
      className="interactive-btn fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-whatsapp hover:bg-[#166534] text-white shadow-lg shadow-black/20 font-semibold text-[15px] whitespace-nowrap"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
