import { ClipboardList, MessageCircle, ShieldCheck, Camera, Paintbrush } from 'lucide-react';
import { BUSINESS, WHATSAPP_LINK } from '../config/site';
import { IMAGES } from '../config/images';

const FEATURES = [
  {
    icon: Camera,
    title: 'Orçamento por foto',
    description: 'Mande fotos do dano pelo WhatsApp e receba uma avaliação',
  },
  {
    icon: Paintbrush,
    title: 'Cor original',
    description: 'Tinta acertada no tom do seu carro, sem diferença de cor',
  },
  {
    icon: ShieldCheck,
    title: 'Serviço garantido',
    description: 'Acabamento conferido peça por peça antes da entrega',
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[92vh] flex items-center overflow-hidden bg-dark pt-28 pb-16 md:pt-32"
    >
      {/* Background photo with overlays that keep the text readable */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <img
          src={IMAGES.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center motion-safe:animate-fadeIn"
        />
        <div className="absolute inset-0 bg-dark/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-dark" />
        <div className="absolute -top-24 -right-32 h-96 w-96 rounded-full bg-secondary-600/20 blur-3xl" />
      </div>

      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-200 mb-6 motion-safe:animate-slideUp">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary-500" aria-hidden="true" />
            Funilaria · Pintura · Martelinho de ouro
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-5 motion-safe:animate-slideUp">
            Seu carro com cara de <span className="text-secondary-500">novo</span> de novo
          </h1>

          <p className="text-lg md:text-xl text-primary-200 mb-9 max-w-xl mx-auto leading-relaxed motion-safe:animate-slideUp">
            Na {BUSINESS.fullName} cuidamos de amassados, riscos e pintura com acabamento de
            fábrica e atendimento transparente do orçamento à entrega.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 justify-center motion-safe:animate-slideUp">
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

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-20 max-w-4xl mx-auto">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl p-6 bg-white/[0.06] border border-white/10 backdrop-blur-sm text-center sm:text-left"
            >
              <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-secondary-600/15 text-secondary-400 mb-4">
                <Icon size={22} strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-lg text-white mb-1">{title}</h3>
              <p className="text-primary-300 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
