import { Check, CheckCircle2, Eye, UserCheck } from 'lucide-react';
import { BUSINESS } from '../config/site';
import { IMAGES } from '../config/images';

const HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    title: 'Acabamento caprichado',
    description: 'Preparação, pintura e polimento feitos sem pular etapas',
  },
  {
    icon: Eye,
    title: 'Transparência',
    description: 'Você sabe o que será feito e quanto vai custar antes de começar',
  },
  {
    icon: UserCheck,
    title: 'Atendimento direto',
    description: 'Fale com quem vai cuidar do seu carro, sem intermediários',
  },
];

const CHECKLIST = [
  'Avaliação do dano sem compromisso',
  'Tinta acertada na cor original',
  'Preparação e secagem corretas',
  'Conferência final junto com você',
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-block text-secondary-600 font-bold text-sm tracking-wide uppercase mb-3">
              Sobre nós
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight mb-6">
              Por que a <span className="text-secondary-600">{BUSINESS.name}</span>
            </h2>
            <p className="text-lg text-ink-muted mb-4 leading-relaxed">
              A {BUSINESS.fullName} é uma oficina de funilaria e pintura que trata cada carro como se
              fosse o nosso.
            </p>
            <p className="text-lg text-ink-muted mb-8 leading-relaxed">
              Seja um risco na porta ou o reparo depois de uma batida, o objetivo é o mesmo: devolver o
              seu carro com a aparência que ele tinha antes.
            </p>

            <div className="space-y-5">
              {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center h-11 w-11 rounded-xl bg-secondary-50 text-secondary-600">
                    <Icon size={20} strokeWidth={2.25} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-dark">{title}</h3>
                    <p className="text-ink-muted text-sm">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative pb-24 sm:pb-16 md:pb-0">
            <div className="relative overflow-hidden rounded-3xl shadow-elevated aspect-[4/5] sm:aspect-[4/3] md:aspect-[4/5] bg-primary-100">
              <img
                src={IMAGES.about}
                alt="Profissional preparando um carro na cabine de pintura"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" aria-hidden="true" />
            </div>

            <div className="absolute -bottom-0 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 md:-bottom-10 md:-left-10 md:right-auto rounded-2xl bg-dark/95 backdrop-blur p-6 shadow-elevated border border-white/10">
              <h3 className="text-lg font-bold text-white mb-1">Nosso compromisso</h3>
              <p className="text-primary-300 text-xs mb-4">Em todo serviço, do mais simples ao mais completo:</p>
              <ul className="space-y-2.5">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-white text-sm font-semibold">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-secondary-600">
                      <Check size={12} strokeWidth={3.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
