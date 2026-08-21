import Image from 'next/image';
import Skills from '@/components/Skills';
import { landingSettings } from '@/data/content';

export const metadata = { title: 'About — Simone Heeb' };

export default function AboutPage() {
  const settings = landingSettings;

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-signal">// about</p>
      <h1 className="font-display text-4xl font-700 text-paper sm:text-5xl">
        {settings.fullName}
      </h1>
      <p className="mt-2 font-display text-lg text-mist">{settings.headline}</p>

      <div className="mt-10 flex flex-col gap-10 sm:flex-row">
        <div className="relative aspect-square w-full max-w-[220px] shrink-0 overflow-hidden rounded-lg border border-line">
          <Image
            src="/images/simone-heeb.jpg"
            alt={`Portrait of ${settings.fullName}`}
            fill
            sizes="220px"
            className="object-cover"
          />
        </div>

        <div className="space-y-4 text-base leading-relaxed text-mist">
          {settings.bio.split('\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          {settings.location && (
            <p className="font-mono text-sm text-mist">📍 {settings.location}</p>
          )}

          <div className="flex flex-wrap gap-4 pt-2 font-mono text-sm">
            {settings.upworkUrl && (
              <a href={settings.upworkUrl} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
                Upwork ↗
              </a>
            )}
            {settings.githubUrl && (
              <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
                GitHub ↗
              </a>
            )}
            {settings.linkedinUrl && (
              <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-signal hover:underline">
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 -mx-6">
        <Skills skills={settings.skills} />
      </div>
    </section>
  );
}
