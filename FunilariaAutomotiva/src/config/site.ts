// Central place for business data reused across components.
// TODO: replace placeholder name, WhatsApp number, address and hours with real business data before launch.
export const BUSINESS = {
  name: 'Prime',
  tagline: 'Funilaria & Pintura',
  fullName: 'Prime Funilaria & Pintura',
};

export const WHATSAPP_NUMBER = '5511999999999';

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINK = buildWhatsAppLink(
  `Olá! Vim pelo site da ${BUSINESS.fullName} e gostaria de um orçamento.`
);

export const CONTACT = {
  phoneDisplay: '(11) 99999-9999',
  address: 'Rua Exemplo, 123 - Centro, São Paulo - SP',
  hours: 'Segunda a sexta, das 8h às 18h · Sábado, das 8h às 12h',
};

// Embeds the address without an API key; stays in sync with CONTACT.address.
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  CONTACT.address
)}&output=embed`;
