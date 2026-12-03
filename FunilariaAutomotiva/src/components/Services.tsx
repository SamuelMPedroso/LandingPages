import { Hammer, Paintbrush, Sparkles, Wrench, Droplets, ShieldCheck, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, BUSINESS } from '../config/site';
import { IMAGES } from '../config/images';

const SERVICES = [
  {
    icon: Wrench,
    title: 'Funilaria',
    image: IMAGES.services.funilaria,
    alt: 'Carro em reparo de lataria na oficina',
    description: 'Reparo de lataria amassada, desamassamento e substituição de peças após colisões.',
  },
  {
    icon: Paintbrush,
    title: 'Pintura automotiva',
    image: IMAGES.services.pintura,
    alt: 'Profissional pintando a lataria de um carro azul',
    description: 'Pintura parcial ou completa com tinta de qualidade e cor acertada no tom original.',
  },
  {
    icon: Hammer,
    title: 'Martelinho de ouro',
    image: IMAGES.services.martelinho,
    alt: 'Profissional de luvas trabalhando na lataria de um carro',
    description: 'Remoção de pequenos amassados sem pintura, preservando a pintura original do carro.',
  },
  {
    icon: ShieldCheck,
    title: 'Para-choques',
    image: IMAGES.services.paraChoques,
    alt: 'Carro esportivo vermelho em manutenção na oficina',
    description: 'Recuperação de para-choques trincados, ralados ou soltos, com solda plástica e pintura.',
  },
  {
    icon: Sparkles,
    title: 'Polimento',
    image: IMAGES.services.polimento,
    alt: 'Polimento do capô de um carro com politriz',
    description: 'Polimento técnico para remover riscos superficiais e devolver o brilho à pintura.',
  },
  {
    icon: Droplets,
    title: 'Vitrificação',
    image: IMAGES.services.vitrificacao,
    alt: 'Gotas de água sobre pintura protegida',
    description: 'Proteção da pintura contra sol, chuva e sujeira, com brilho duradouro.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-secondary-600 font-bold text-sm tracking-wide uppercase mb-3">
            Serviços
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight mb-4">
            O que fazemos pelo seu <span className="text-secondary-600">carro</span>
          </h2>
          <p className="text-lg text-ink-muted max-w-xl mx-auto">
            Do pequeno risco ao reparo de colisão, tudo em um só lugar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, description, image, alt }) => (
            <article
              key={title}
              className="group flex flex-col overflow-hidden bg-white rounded-2xl shadow-soft border border-primary-100 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-primary-100">
                <img
                  src={image}
                  alt={alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <div className="relative flex flex-1 flex-col px-7 pb-7">
                <div className="-mt-6 mb-4 inline-flex h-12 w-12 items-center justify-center self-start rounded-xl bg-secondary-600 text-white shadow-card ring-4 ring-white">
                  <Icon size={22} strokeWidth={2.25} />
                </div>
                <h3 className="font-bold text-xl text-dark mb-2">{title}</h3>
                <p className="text-ink-muted text-sm leading-relaxed mb-6 flex-1">{description}</p>
                <a
                  href={buildWhatsAppLink(
                    `Olá! Vim pelo site da ${BUSINESS.fullName} e gostaria de um orçamento de ${title.toLowerCase()}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start text-sm font-bold text-secondary-600 hover:text-secondary-700 rounded focus-ring"
                >
                  <MessageCircle size={16} strokeWidth={2.5} />
                  Solicitar orçamento
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
