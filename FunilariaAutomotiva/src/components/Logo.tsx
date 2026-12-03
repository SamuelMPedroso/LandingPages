import { Car } from 'lucide-react';
import { BUSINESS } from '../config/site';

interface LogoProps {
  variant?: 'light' | 'dark';
}

// Icon-based mark until the business provides a real logo file.
export default function Logo({ variant = 'light' }: LogoProps) {
  const nameColor = variant === 'light' ? 'text-dark' : 'text-white';
  const taglineColor = variant === 'light' ? 'text-primary-600' : 'text-primary-300';

  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-600 text-white shadow-soft">
        <Car size={24} strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span className="flex flex-col items-start leading-none">
        <span className={`text-xl font-extrabold tracking-tight ${nameColor}`}>{BUSINESS.name}</span>
        <span className={`text-[0.65rem] font-semibold tracking-wide uppercase ${taglineColor}`}>
          {BUSINESS.tagline}
        </span>
      </span>
    </span>
  );
}
