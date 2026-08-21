interface SkillsProps {
  skills: string[];
}

export default function Skills({ skills }: SkillsProps) {
  if (!skills || skills.length === 0) return null;

  return (
    <section id="work" className="border-t border-line bg-ink py-16">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-mist">
          // stack &amp; tools
        </p>
        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-line px-4 py-2 font-mono text-sm text-paper"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
