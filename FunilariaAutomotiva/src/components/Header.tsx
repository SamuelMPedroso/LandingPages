import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BUSINESS, WHATSAPP_LINK } from '../config/site';
import Logo from './Logo';

const NAV_LINKS = [
  { id: 'home', label: 'Início' },
  { id: 'services', label: 'Serviços' },
  { id: 'process', label: 'Como funciona' },
  { id: 'about', label: 'Sobre' },
  { id: 'quote', label: 'Orçamento' },
  { id: 'contact', label: 'Contato' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 transition-shadow duration-300 ${
        isScrolled ? 'shadow-card' : 'shadow-none'
      }`}
    >
      <div className="container flex justify-between items-center py-3">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-lg focus-ring"
          aria-label={`${BUSINESS.fullName} - voltar ao início`}
        >
          <Logo />
        </button>

        {/* Desktop Menu */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="px-3.5 py-2 rounded-lg text-ink-muted hover:text-secondary-600 hover:bg-secondary-50 transition-colors font-semibold text-sm focus-ring"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-soft transition-colors focus-ring"
          >
            <MessageCircle size={18} strokeWidth={2.5} />
            Falar no WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-secondary-600 p-1.5 rounded-lg focus-ring"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav aria-label="Navegação móvel" className="lg:hidden bg-white border-t border-primary-100 py-4">
          <div className="container flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-ink-muted hover:text-secondary-600 hover:bg-secondary-50 transition-colors font-semibold py-2.5 px-3 rounded-lg focus-ring"
              >
                {link.label}
              </button>
            ))}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-600 text-white px-5 py-3 rounded-lg font-bold text-sm shadow-soft transition-colors focus-ring"
            >
              <MessageCircle size={18} strokeWidth={2.5} />
              Falar no WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
