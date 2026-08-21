export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 font-mono text-xs text-mist sm:flex-row">
        <p>© {new Date().getFullYear()} Simone Heeb. All rights reserved.</p>
        <p>Built with Nest.js, Next.js &amp; PostgreSQL.</p>
      </div>
    </footer>
  );
}
