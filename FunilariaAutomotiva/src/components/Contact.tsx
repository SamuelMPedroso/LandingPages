import { MapPin, Clock, MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_LINK, CONTACT, MAPS_EMBED_URL, BUSINESS } from '../config/site';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-primary-50">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-secondary-600 font-bold text-sm tracking-wide uppercase mb-3">
            Contato
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight mb-4">
            Venha até a <span className="text-secondary-600">oficina</span>
          </h2>
          <p className="text-lg text-ink-muted max-w-xl mx-auto">
            Traga seu carro para uma avaliação ou fale com a gente pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-7 sm:p-8 shadow-soft border border-primary-100 flex flex-col gap-6">
            <address className="not-italic flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-11 w-11 rounded-xl bg-secondary-50 text-secondary-600">
                  <MapPin size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-dark mb-0.5">Endereço</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{CONTACT.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-11 w-11 rounded-xl bg-secondary-50 text-secondary-600">
                  <Clock size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-dark mb-0.5">Horário</h3>
                  <p className="text-ink-muted text-sm leading-relaxed">{CONTACT.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-11 w-11 rounded-xl bg-secondary-50 text-secondary-600">
                  <Phone size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-dark mb-0.5">Telefone</h3>
                  <a
                    href={`tel:+55${CONTACT.phoneDisplay.replace(/\D/g, '')}`}
                    className="text-ink-muted text-sm hover:text-secondary-600 transition-colors rounded focus-ring"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </address>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-600 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-soft transition-colors focus-ring"
            >
              <MessageCircle size={19} strokeWidth={2.5} />
              Chamar no WhatsApp
            </a>
          </div>

          {/* Google Maps */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden shadow-card min-h-[320px] bg-primary-100">
            <iframe
              title={`Localização ${BUSINESS.fullName}`}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={MAPS_EMBED_URL}
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
