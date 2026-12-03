import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../config/site';

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      title="Falar no WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-elevated hover:bg-whatsapp-600 hover:scale-105 transition-all focus-ring"
    >
      <MessageCircle size={28} strokeWidth={2.25} />
    </a>
  );
}
