import { ClipboardList, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../config/site';
import { IMAGES } from '../config/images';

export default function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-dark py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <img
          src={IMAGES.ctaBanner}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/85 to-dark/30" />
      </div>

      <div className="container">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.1] mb-5">
            Amassou, riscou ou bateu? <span className="text-secondary-500">A gente resolve.</span>
          </h2>
          <p className="text-lg text-primary-200 mb-9 leading-relaxed">
            Mande as fotos agora e receba a avaliação do seu carro sem sair de casa.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 bg-secondary-600 text-white px-7 py-3.5 rounded-xl text-base font-bold shadow-card hover:bg-secondary-700 hover:-translate-y-0.5 transition-all focus-ring focus-visible:ring-offset-dark"
            >
              <ClipboardList size={19} strokeWidth={2.5} />
              Pedir orçamento
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white/5 text-white border border-white/20 px-7 py-3.5 rounded-xl text-base font-bold hover:bg-white/10 hover:-translate-y-0.5 transition-all focus-ring focus-visible:ring-offset-dark"
            >
              <MessageCircle size={19} strokeWidth={2.5} className="text-whatsapp" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
