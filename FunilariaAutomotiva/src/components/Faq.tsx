import { ChevronDown } from 'lucide-react';

// TODO: confirm each answer with the business owner before launch.
const QUESTIONS = [
  {
    question: 'O orçamento tem custo?',
    answer:
      'Não. Você pode mandar fotos pelo WhatsApp para uma primeira avaliação ou trazer o carro até a oficina para um orçamento sem compromisso.',
  },
  {
    question: 'Quanto tempo o carro fica na oficina?',
    answer:
      'Depende do tamanho do reparo. Pequenos serviços, como martelinho de ouro e polimento, costumam ser rápidos; funilaria e pintura levam mais tempo por causa da preparação e secagem. O prazo é informado junto com o orçamento.',
  },
  {
    question: 'A cor da pintura fica igual à original?',
    answer:
      'Sim. A tinta é preparada a partir do código de cor do veículo e ajustada no tom real do carro, considerando o desgaste da pintura com o tempo.',
  },
  {
    question: 'Vocês atendem carros com seguro?',
    answer:
      'Fale com a gente pelo WhatsApp informando a seguradora. Explicamos como funciona o atendimento no seu caso.',
  },
  {
    question: 'Quais formas de pagamento são aceitas?',
    answer: 'As formas de pagamento e condições de parcelamento são combinadas no momento do orçamento.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-secondary-600 font-bold text-sm tracking-wide uppercase mb-3">
            Dúvidas
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight mb-4">
            Perguntas <span className="text-secondary-600">frequentes</span>
          </h2>
          <p className="text-lg text-ink-muted max-w-xl mx-auto">
            O que mais nos perguntam antes de trazer o carro.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {QUESTIONS.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-2xl border border-primary-100 bg-surface shadow-soft open:bg-white open:shadow-card transition-shadow"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 font-bold text-dark focus-ring [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  size={20}
                  className="flex-shrink-0 text-secondary-600 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-6 pb-5 -mt-1 text-ink-muted text-sm leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
