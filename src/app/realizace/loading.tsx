import { ProjectCardSkeleton } from '@/components/projects/ProjectCard';
import { Section } from '@/components/ui/primitives';

/** Stav načítání seznamu realizací — drží rozvržení, takže nevzniká posun. */
export default function Loading() {
  return (
    <Section aria-busy="true" aria-label="Načítáme realizace">
      <div className="skeleton h-3 w-40" />
      <div className="skeleton mt-s7 h-12 w-72" />
      <div className="skeleton mt-s5 h-4 w-full max-w-2xl" />
      <div className="skeleton mt-s2 h-4 w-full max-w-xl" />

      <div className="border-rule mt-s9 flex gap-s4 border-y py-s4">
        <div className="skeleton h-14 flex-1" />
        <div className="skeleton h-14 flex-1" />
        <div className="skeleton h-14 flex-1" />
      </div>

      <ul className="mt-s8 grid gap-s8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i}>
            <ProjectCardSkeleton />
          </li>
        ))}
      </ul>
    </Section>
  );
}
