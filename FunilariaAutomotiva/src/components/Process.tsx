import { Camera, FileText, Wrench, KeyRound } from 'lucide-react';

const STEPS = [
  {
    icon: Camera,
    title: 'Envie as fotos',
    description: 'Fotografe o dano de perto e de longe e mande pelo WhatsApp.',
  },
  {
    icon: FileText,
    title: 'Receba o orçamento',
    description: 'Avaliamos e passamos o valor e o prazo, sem compromisso.',
  },
  {
    icon: Wrench,
    title: 'Reparo na oficina',
    description: 'Seu carro passa por funilaria, preparação e pintura com cuidado.',
  },
  {
    icon: KeyRound,
    title: 'Retire seu carro',
    description: 'Conferimos o acabamento com você e entregamos o carro limpo.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-28 bg-primary-50">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-secondary-600 font-bold text-sm tracking-wide uppercase mb-3">
            Como funciona
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight mb-4">
            Simples do <span className="text-secondary-600">começo ao fim</span>
          </h2>
          <p className="text-lg text-ink-muted max-w-xl mx-auto">
            Você acompanha cada etapa e sabe exatamente o que está sendo feito.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="relative bg-white rounded-2xl p-7 shadow-soft border border-primary-100">
              <span
                className="absolute top-6 right-6 text-4xl font-extrabold text-primary-100 leading-none select-none"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-dark text-white mb-5">
                <Icon size={22} strokeWidth={2.25} />
              </div>
              <h3 className="font-bold text-lg text-dark mb-1.5">
                <span className="sr-only">Passo {index + 1}: </span>
                {title}
              </h3>
              <p className="text-ink-muted text-sm leading-relaxed">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
