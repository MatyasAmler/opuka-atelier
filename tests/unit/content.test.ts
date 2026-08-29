import { describe, expect, it } from 'vitest';

import { articles } from '@/content/journal';
import { legalDocs } from '@/content/legal';
import { people } from '@/content/people';
import { getProject, projects, relatedProjects } from '@/content/projects';
import { services } from '@/content/services';
import { phases } from '@/content/process';

/**
 * Obsah spravuje klient v `src/content/*`. Tyhle testy hlídají, že si
 * při editaci nerozbije odkazy mezi soubory ani povinná pole — a to dřív,
 * než se to projeví jako 404 na produkci.
 */

describe('realizace', () => {
  it('mají jedinečné slugy i čísla akcí', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.code)).size).toBe(projects.length);
  });

  it('mají vyplněná všechna povinná pole', () => {
    for (const project of projects) {
      expect(project.title.length, project.slug).toBeGreaterThan(3);
      expect(project.summary.length, project.slug).toBeGreaterThan(40);
      expect(project.imageAlt.length, project.slug).toBeGreaterThan(15);
      expect(project.technologies.length, project.slug).toBeGreaterThan(0);
      expect(project.sections.length, project.slug).toBeGreaterThanOrEqual(3);
      expect(project.outcome.length, project.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it('mají v tabulce fakt rozsah a odpovědného restaurátora — kvůli referenčnímu listu', () => {
    for (const project of projects) {
      const labels = project.facts.map((f) => f.label);
      expect(labels, project.slug).toContain('Rozsah');
      expect(labels, project.slug).toContain('Odpovědný restaurátor');
      expect(labels, project.slug).toContain('Investor');
    }
  });

  it('mají popisky obrázků, které nejsou jen názvem akce', () => {
    for (const project of projects) {
      expect(project.imageAlt.toLowerCase(), project.slug).not.toBe(project.title.toLowerCase());
    }
  });

  it('mají alespoň tři akce označené jako stěžejní pro domovskou stránku', () => {
    expect(projects.filter((p) => p.featured).length).toBeGreaterThanOrEqual(3);
  });

  it('souvisejících akcí je nejvýš tři a nikdy mezi nimi není akce sama', () => {
    for (const project of projects) {
      const related = relatedProjects(project);
      expect(related.length, project.slug).toBeLessThanOrEqual(3);
      expect(
        related.map((r) => r.slug),
        project.slug,
      ).not.toContain(project.slug);
    }
  });
});

describe('lidé', () => {
  it('odkazují jen na existující realizace', () => {
    for (const person of people) {
      for (const slug of person.projects) {
        expect(getProject(slug), `${person.slug} → ${slug}`).toBeDefined();
      }
    }
  });

  it('mají jedinečné slugy a vyplněný obor', () => {
    expect(new Set(people.map((p) => p.slug)).size).toBe(people.length);
    for (const person of people) {
      expect(person.focus.length, person.slug).toBeGreaterThan(30);
      expect(person.personal.length, person.slug).toBeGreaterThan(20);
    }
  });

  it('u licencovaných restaurátorů uvádí číslo licence', () => {
    const licensed = people.filter((p) => p.group === 'vedeni' || p.group === 'restauratori');
    for (const person of licensed) {
      expect(person.licence, person.slug).toMatch(/lic\. MK ČR \d+\/\d{4}/);
    }
  });
});

describe('žurnál', () => {
  it('má jedinečné slugy a validní datum', () => {
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
    for (const article of articles) {
      expect(article.published, article.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(article.published)), article.slug).toBe(false);
    }
  });

  it('má u každého textu perex v délce použitelné jako meta description', () => {
    for (const article of articles) {
      expect(article.perex.length, article.slug).toBeGreaterThan(60);
      expect(article.perex.length, article.slug).toBeLessThan(200);
    }
  });

  it('má tělo poskládané jen ze známých typů bloků', () => {
    const known = new Set(['p', 'h2', 'ul', 'ol', 'quote', 'note']);
    for (const article of articles) {
      expect(article.body.length, article.slug).toBeGreaterThan(4);
      for (const block of article.body) expect(known.has(block.kind), block.kind).toBe(true);
    }
  });
});

describe('služby a metodika', () => {
  it('mají u každé služby cenu i dobu', () => {
    for (const service of services) {
      expect(service.priceFrom.length, service.id).toBeGreaterThan(3);
      expect(service.duration.length, service.id).toBeGreaterThan(3);
      expect(service.when.length, service.id).toBeGreaterThanOrEqual(3);
      expect(service.deliverables.length, service.id).toBeGreaterThanOrEqual(3);
    }
  });

  it('mají sedm fází očíslovaných vzestupně', () => {
    expect(phases).toHaveLength(7);
    expect(phases.map((p) => p.n)).toEqual(['01', '02', '03', '04', '05', '06', '07']);
  });

  it('mají u každé fáze popsané riziko — to je jádro hodnoty stránky', () => {
    for (const phase of phases) {
      expect(phase.risk.title.length, phase.n).toBeGreaterThan(5);
      expect(phase.risk.text.length, phase.n).toBeGreaterThan(60);
    }
  });
});

describe('právní stránky', () => {
  it('existují všechny čtyři a mají datum aktualizace', () => {
    expect(legalDocs).toHaveLength(4);
    for (const doc of legalDocs) {
      expect(doc.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(doc.body.length, doc.slug).toBeGreaterThan(3);
    }
  });
});
