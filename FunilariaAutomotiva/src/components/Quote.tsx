import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Send, Camera } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../config/site';

const SERVICE_OPTIONS = [
  'Funilaria',
  'Pintura automotiva',
  'Martelinho de ouro',
  'Para-choques',
  'Polimento',
  'Vitrificação',
  'Não sei / preciso de avaliação',
];

const INITIAL_FORM = {
  name: '',
  vehicle: '',
  service: '',
  details: '',
};

type QuoteForm = typeof INITIAL_FORM;

function buildQuoteMessage(form: QuoteForm) {
  return [
    `Olá! Vim pelo site da ${BUSINESS.fullName} e gostaria de um orçamento.`,
    '',
    `*Nome:* ${form.name}`,
    `*Veículo:* ${form.vehicle}`,
    `*Serviço:* ${form.service}`,
    form.details ? `*Detalhes:* ${form.details}` : null,
    '',
    'Vou enviar as fotos do dano em seguida.',
  ]
    .filter((line) => line !== null)
    .join('\n');
}

// No backend: the form composes a WhatsApp message and opens the chat with it.
export default function Quote() {
  const [form, setForm] = useState<QuoteForm>(INITIAL_FORM);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.open(buildWhatsAppLink(buildQuoteMessage(form)), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="quote" className="py-20 md:py-28 bg-primary-50">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start max-w-5xl mx-auto">
          <div className="lg:col-span-2">
            <span className="inline-block text-secondary-600 font-bold text-sm tracking-wide uppercase mb-3">
              Orçamento
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-dark tracking-tight mb-6">
              Peça seu <span className="text-secondary-600">orçamento</span>
            </h2>
            <p className="text-lg text-ink-muted mb-8 leading-relaxed">
              Preencha os dados ao lado e a conversa abre no WhatsApp com tudo pronto. É só enviar as
              fotos do dano.
            </p>

            <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft border border-primary-100">
              <div className="flex-shrink-0 flex items-center justify-center h-11 w-11 rounded-xl bg-secondary-50 text-secondary-600">
                <Camera size={20} strokeWidth={2.25} />
              </div>
              <div>
                <h3 className="font-bold text-base text-dark mb-0.5">Dica para as fotos</h3>
                <p className="text-ink-muted text-sm leading-relaxed">
                  Tire uma foto de perto do dano e outra de longe, mostrando a peça inteira, com boa luz.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-2xl p-7 sm:p-8 shadow-card border border-primary-100 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-bold text-dark mb-1.5">
                  Seu nome
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Como podemos te chamar?"
                  className="form-field"
                />
              </div>
              <div>
                <label htmlFor="quote-vehicle" className="block text-sm font-bold text-dark mb-1.5">
                  Veículo
                </label>
                <input
                  id="quote-vehicle"
                  name="vehicle"
                  type="text"
                  required
                  value={form.vehicle}
                  onChange={handleChange}
                  placeholder="Modelo, ano e cor"
                  className="form-field"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quote-service" className="block text-sm font-bold text-dark mb-1.5">
                Serviço
              </label>
              <select
                id="quote-service"
                name="service"
                required
                value={form.service}
                onChange={handleChange}
                className="form-field"
              >
                <option value="" disabled>
                  Selecione um serviço
                </option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quote-details" className="block text-sm font-bold text-dark mb-1.5">
                Conte o que aconteceu <span className="font-medium text-ink-muted">(opcional)</span>
              </label>
              <textarea
                id="quote-details"
                name="details"
                rows={4}
                value={form.details}
                onChange={handleChange}
                placeholder="Ex.: amassado na porta traseira direita depois de uma batida no estacionamento"
                className="form-field resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-600 text-white px-6 py-3.5 rounded-xl font-bold text-base shadow-soft transition-colors focus-ring"
            >
              <Send size={18} strokeWidth={2.5} />
              Enviar pelo WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
