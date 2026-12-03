import { BUSINESS, CONTACT } from '../config/site';
import Logo from './Logo';

const FOOTER_LINKS = [
  { href: '#home', label: 'Início' },
  { href: '#services', label: 'Serviços' },
  { href: '#process', label: 'Como funciona' },
  { href: '#about', label: 'Sobre' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '#contact', label: 'Contato' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-14">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* About */}
          <div>
            <div className="mb-4">
              <Logo variant="dark" />
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Funilaria, pintura e estética automotiva com acabamento caprichado e atendimento transparente.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4 text-white/90">Links Rápidos</h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-white/60 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-secondary-400 transition-colors focus-ring rounded">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wide mb-4 text-white/90">Atendimento</h4>
            <ul className="space-y-2.5 text-white/60 text-sm">
              <li>{CONTACT.address}</li>
              <li>{CONTACT.hours}</li>
              <li>{CONTACT.phoneDisplay}</li>
            </ul>
          </div>
        </div>

        <hr className="border-white/10 mb-8" />

        <div className="text-center text-white/50 text-sm">
          <p>
            © {currentYear} {BUSINESS.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
