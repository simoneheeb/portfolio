import Image from 'next/image';
import Link from 'next/link';
import type { LandingSettings } from '@/types';

interface HeroProps {
  settings: LandingSettings;
}

/**
 * The hero is the page's thesis: Simone's role, his availability, and a
 * direct path to hiring him (Upwork / contact). The portrait sits inside a
 * thin bordered frame with a corner "readout" label — a small nod to the
 * systems-console identity — instead of a generic soft-shadow photo card.
 */
export default function Hero({ settings }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
          <span
            className={`status-dot h-1.5 w-1.5 rounded-full ${
              settings.availableForWork ? 'bg-signal' : 'bg-mist/50'
            }`}
          />
          {settings.availableForWork ? 'Available for new projects' : 'Currently booked'}
        </p>

        <h1 className="font-display text-4xl font-700 leading-[1.05] tracking-tight text-paper sm:text-6xl">
          {settings.fullName}
        </h1>
        <p className="mt-4 font-display text-xl text-mist sm:text-2xl">{settings.headline}</p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-mist">{settings.bio}</p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {settings.upworkUrl && (
            <a
              href={settings.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-signal px-6 py-3 font-mono text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Hire me on Upwork
            </a>
          )}
          <Link
            href="/contact"
            className="rounded-md border border-line px-6 py-3 font-mono text-sm text-paper transition-colors hover:border-signal hover:text-signal"
          >
            Get in touch
          </Link>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line">
          <Image
            src="/images/simone-heeb.jpg"
            alt={`Portrait of ${settings.fullName}`}
            fill
            priority
            sizes="(max-width: 1024px) 60vw, 380px"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-4 -left-4 rounded-md border border-line bg-ink px-4 py-2 font-mono text-xs text-mist">
          {settings.location || 'Remote'} · {settings.skills[0] || 'Full-Stack'}
        </div>
      </div>
    </section>
  );
}
