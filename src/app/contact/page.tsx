import ContactForm from '@/components/ContactForm';
import { landingSettings } from '@/data/content';

export const metadata = { title: 'Contact — Simone Heeb' };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-signal">// contact</p>
      <h1 className="font-display text-4xl font-700 text-paper sm:text-5xl">Let&apos;s talk</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-mist">
        Tell me a bit about your project and I&apos;ll get back to you shortly
        {landingSettings.email ? ` — or email me directly at ${landingSettings.email}.` : '.'}
      </p>

      <div className="mt-12">
        <ContactForm />
      </div>
    </section>
  );
}
