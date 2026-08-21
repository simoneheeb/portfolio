import Link from 'next/link';
import { landingSettings } from '@/data/content';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/#work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
];

// Static version: the availability badge reflects the value hand-set in
// src/data/content.ts rather than a live websocket connection (there's
// no backend here to be "online" or "offline").
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-lg font-700 tracking-tight text-paper">
          Simone Heeb
        </Link>

        <ul className="hidden items-center gap-8 font-mono text-sm text-mist sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition-colors hover:text-paper">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 font-mono text-xs text-mist">
          <span
            className={`h-2 w-2 rounded-full ${
              landingSettings.availableForWork ? 'bg-signal' : 'bg-mist/40'
            }`}
            aria-hidden="true"
          />
          <span>{landingSettings.availableForWork ? 'available' : 'booked'}</span>
        </div>
      </nav>
    </header>
  );
}
