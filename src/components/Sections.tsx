import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LINKS, SECTION_IDS, type SectionId } from '../data/content';
import { useSettings } from '../lib/settings';
import { Card, Chip, Counter, ExtLink, Reveal, SectionHeader, Txt } from './ui';
import { FlowDiagram } from './FlowDiagram';

const TONES = ['var(--c-mint)', 'var(--c-blue)', 'var(--c-violet)', 'var(--c-amber)'];

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const { t } = useSettings();
  const index = SECTION_IDS.indexOf(id) + 1;
  return (
    <section
      id={id}
      aria-labelledby={`h-${index}`}
      className="relative scroll-mt-16 py-20 md:py-28 pro:border-t pro:border-line pro:py-10"
    >
      <SectionHeader index={index} title={t.sections[id]} />
      {children}
    </section>
  );
}

/* ---------- 01 · Sobre mí ---------- */
export function About() {
  const { t } = useSettings();
  const a = t.about;
  return (
    <Section id="sobre-mi">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal>
            <p className="text-2xl font-medium leading-snug md:text-3xl">{a.lead}</p>
            <p className="mt-5 max-w-2xl text-lg text-muted">{a.body}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {a.pillars.map((p, i) => (
              <li key={p.tag}>
                <Reveal delay={i * 0.1} className="h-full">
                  <Card className="h-full p-5">
                    <p className="label" style={{ color: TONES[i] }}>{p.tag}</p>
                    <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted">{p.text}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <Reveal>
            <div className="relative mx-auto flex aspect-[4/5] max-w-xs items-center justify-center overflow-hidden rounded-2xl border border-dashed border-line bg-surface lg:max-w-none">
              <span className="todo">{a.photo}</span>
              <span aria-hidden className="absolute left-3 top-3 size-3 border-l border-t border-accent" />
              <span aria-hidden className="absolute bottom-3 right-3 size-3 border-b border-r border-accent" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-3 gap-3">
              {a.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-line p-3 text-center">
                  <dd className="font-mono text-3xl font-medium text-accent">
                    <Counter to={m.value} pad={2} />
                  </dd>
                  <dt className="label mt-1 !text-[10px] !tracking-[0.12em]">{m.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ---------- 02 · Experiencia ---------- */
export function Experience() {
  const { t, fx } = useSettings();
  const e = t.experience;
  return (
    <Section id="experiencia">
      <Reveal>
        <p className="label">{e.companyLabel}</p>
        <h3 className="mt-1 font-mono text-2xl font-medium text-accent">{e.company}</h3>
        <p className="mt-1 text-sm text-muted">{e.companyNote}</p>
      </Reveal>

      <ol className="relative mt-8 space-y-6 pl-8 md:pl-12">
        <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-line md:left-[9px]" />
        <motion.span
          aria-hidden
          className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-accent md:left-[9px]"
          initial={fx ? { scaleY: 0 } : false}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
        {e.roles.map((r, i) => (
          <li key={r.title} className="relative">
            <span
              aria-hidden
              className={`absolute -left-8 top-6 size-3.5 rounded-full border-2 bg-bg md:-left-12 md:size-[18px] ${
                r.current ? 'border-accent' : 'border-accent-2'
              }`}
              style={r.current ? { boxShadow: '0 0 14px rgba(var(--accent-rgb),.7)' } : undefined}
            />
            <Reveal delay={i * 0.12}>
              <Card className="p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{r.period}</p>
                  {r.current && (
                    <span className="flex items-center gap-2 rounded-full border border-accent/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      <span className="size-1.5 rounded-full bg-accent" style={{ animation: 'blink 2s ease-in-out infinite' }} />
                      {t.ui.current}
                    </span>
                  )}
                  {r.type && <span className="chip">{r.type}</span>}
                </div>
                <h4 className="mt-3 text-xl font-semibold md:text-2xl">{r.title}</h4>
                <ul className="mt-3 space-y-1.5 text-muted">
                  {r.bullets.map((b) => (
                    <li key={b}>
                      <Txt>{b}</Txt>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- 03 · Proyectos ---------- */
function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 text-muted">
      {items.map((b) => (
        <li key={b} className="flex gap-3">
          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  const { t, fx } = useSettings();
  const p = t.projects;
  const tl = p.teleton;
  return (
    <Section id="proyectos">
      <Reveal>
        <Card className="p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--on-accent)]">
              {p.featured}
            </span>
            <span className="label">{tl.kind}</span>
            <span className="label">· {tl.period} · {tl.team}</span>
          </div>
          <h3 className="mt-5 max-w-3xl text-2xl font-semibold tracking-tight md:text-4xl">{tl.name}</h3>
          <p className="mt-4 max-w-3xl text-lg text-ink/90">{tl.summary}</p>
          <Bullets items={tl.bullets} />

          <div className="mt-8 rounded-xl border border-line bg-bg/60 p-4 md:p-6">
            <p className="label mb-4">
              <span className="text-accent">▸</span> {tl.flowLabel}
            </p>
            <FlowDiagram steps={tl.flow} ariaLabel={tl.flowAria} />
          </div>

          <figure className="mt-6 overflow-hidden rounded-xl border border-line bg-bg/60">
            <figcaption className="label border-b border-line px-4 py-3 md:px-6">
              <span className="text-accent">▸</span> {tl.shot.label}
            </figcaption>
            <img
              src={`${import.meta.env.BASE_URL}img/${fx ? 'teleton-dashboard.gif' : 'teleton-dashboard-poster.webp'}`}
              alt={tl.shot.alt}
              width={800}
              height={570}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <p className="px-4 py-3 text-sm text-muted md:px-6">{tl.shot.caption}</p>
          </figure>

          <p className="label mt-8">
            <span className="text-accent">▸</span> {tl.metricsLabel}
          </p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-3">
            {tl.metrics.map((m, i) => (
              <div key={m.label} className="rounded-xl border border-line p-4">
                <dd className="font-mono text-3xl font-medium md:text-4xl" style={{ color: TONES[[0, 1, 3][i]] }}>
                  <Counter to={m.value} prefix={m.prefix} />
                </dd>
                <dt className="mt-1 text-sm text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
            {tl.tags.map((tag) => (
              <li key={tag}>
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>

      <Reveal delay={0.1} className="mt-6">
        <Card className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="label !text-accent-2">{p.secondary} 02</span>
            <span className="label">{p.flexibook.kind}</span>
            <span className="label">· {p.flexibook.period} · {p.flexibook.team}</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">{p.flexibook.name}</h3>
          <Bullets items={p.flexibook.bullets} />
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
            {p.flexibook.tags.map((tag) => (
              <li key={tag}>
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <ExtLink
              href={LINKS.flexibookRepo}
              missing={p.flexibook.repoMissing}
              label={t.ui.external}
              className="btn"
            >
              {p.flexibook.repo} <span aria-hidden>↗</span>
            </ExtLink>
          </div>
        </Card>
      </Reveal>

      <Reveal className="mt-14">
        <p className="label" style={{ color: 'var(--c-violet)' }}>{p.own.label}</p>
        <h3 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight md:text-3xl">{p.own.title}</h3>
        <p className="mt-3 max-w-2xl text-muted">{p.own.intro}</p>
      </Reveal>
      <ul className="mt-6 grid gap-6 lg:grid-cols-2">
        {p.own.items.map((it, i) => {
          const repo = it.key === 'inspect' ? LINKS.inspectRepo : LINKS.automationRepo;
          return (
            <li key={it.key}>
              <Reveal delay={i * 0.1} className="h-full">
                <Card className="flex h-full flex-col p-6 md:p-7">
                  <span className="label" style={{ color: i === 0 ? 'var(--c-blue)' : 'var(--c-mint)' }}>{it.kind}</span>
                  <h4 className="mt-3 font-mono text-2xl font-semibold tracking-tight">{it.name}</h4>
                  <p className="mt-2 text-ink/90">{it.summary}</p>
                  {it.stages.length > 0 && (
                    <ol className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-[11px] uppercase tracking-wider" aria-label="Etapas">
                      {it.stages.map((st, k) => (
                        <li key={st} className="flex items-center gap-1.5">
                          <span className="rounded-md border px-2 py-1" style={{ color: TONES[k % 4], borderColor: 'currentcolor' }}>
                            {st}
                          </span>
                          {k < it.stages.length - 1 && <span aria-hidden className="text-muted">→</span>}
                        </li>
                      ))}
                    </ol>
                  )}
                  <Bullets items={it.bullets} />
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                    {it.tags.map((tag) => (
                      <li key={tag}>
                        <Chip>{tag}</Chip>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    <ExtLink href={repo} missing={p.own.repoMissing} label={t.ui.external} className="btn">
                      {it.repo} <span aria-hidden>↗</span>
                    </ExtLink>
                    {it.key === 'inspect' && (
                      <ExtLink href={LINKS.inspectDemo} missing={p.own.demoMissing} label={t.ui.external} className="btn btn-primary">
                        {it.demo} <span aria-hidden>↗</span>
                      </ExtLink>
                    )}
                  </div>
                </Card>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal className="mt-14">
        <p className="label" style={{ color: 'var(--c-amber)' }}>{p.more.label}</p>
        <h3 className="mt-2 max-w-2xl text-2xl font-semibold tracking-tight md:text-3xl">{p.more.title}</h3>
        <p className="mt-3 max-w-2xl text-muted">{p.more.intro}</p>
      </Reveal>
      <ul className={`mt-6 grid gap-6 ${p.more.items.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl'}`}>
        {p.more.items.map((it, i) => (
          <li key={it.key}>
            <Reveal delay={i * 0.1} className="h-full">
              <Card className="flex h-full flex-col p-6 md:p-7">
                <span className="label" style={{ color: i === 0 ? 'var(--c-amber)' : 'var(--c-violet)' }}>{it.kind}</span>
                <h4 className="mt-3 text-2xl font-semibold tracking-tight">{it.name}</h4>
                <p className="mt-2 text-ink/90">{it.summary}</p>
                <Bullets items={it.bullets} />
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                  {it.tags.map((tag) => (
                    <li key={tag}>
                      <Chip>{tag}</Chip>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  {it.key === 'retail' && (
                    <ExtLink href={LINKS.retailmaxRepo} missing="TODO" label={t.ui.external} className="btn">
                      {it.repoLabel} <span aria-hidden>↗</span>
                    </ExtLink>
                  )}
                  {it.privateNote && <span className="label">{it.privateNote}</span>}
                </div>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- 04 · Habilidades ---------- */
export function Skills() {
  const { t } = useSettings();
  return (
    <Section id="habilidades">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.skills.groups.map((g, i) => (
          <li key={g.id}>
            <Reveal delay={i * 0.09} className="h-full">
              <Card className="h-full p-5">
                <p className="label" style={{ color: TONES[i] }}>
                  {String(i + 1).padStart(2, '0')} · {g.title}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it}>
                      <Chip>{it}</Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------- 05 · Formación ---------- */
export function Credentials() {
  const { t } = useSettings();
  const c = t.credentials;
  return (
    <Section id="formacion">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Reveal>
          <Card className="h-full p-6">
            <p className="label" style={{ color: TONES[0] }}>{c.certsTitle}</p>
            <h3 className="mt-2 text-xl font-semibold">{c.certsIssuer}</h3>
            <ul className="mt-4 space-y-2">
              {c.certs.map((x) => (
                <li key={x} className="border-t border-line pt-2">
                  {x}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <p className="label" style={{ color: TONES[1] }}>{c.eduTitle}</p>
            <h3 className="mt-2 text-xl font-semibold">{c.eduSchool}</h3>
            <ul className="mt-4 space-y-3">
              {c.edu.map((x) => (
                <li key={x.program} className="border-t border-line pt-3">
                  <p>{x.program}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{x.period}</p>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <Reveal delay={0.2}>
          <Card className="h-full p-6">
            <p className="label" style={{ color: TONES[2] }}>{c.langTitle}</p>
            <ul className="mt-4 space-y-3">
              {c.langs.map((x) => (
                <li key={x.name} className="flex items-center justify-between border-t border-line pt-3">
                  <span>{x.name}</span>
                  <span className="font-mono text-xs text-muted">{x.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------- 06 · Contacto ---------- */
export function Contact() {
  const { t } = useSettings();
  const c = t.contact;
  const rows = [
    { key: 'email', label: c.channels.email, value: LINKS.email, href: `mailto:${LINKS.email}`, ext: false },
    { key: 'linkedin', label: c.channels.linkedin, value: LINKS.linkedin, href: LINKS.linkedin, ext: true },
    { key: 'github', label: c.channels.github, value: LINKS.github, href: LINKS.github, ext: true },
  ];
  return (
    <Section id="contacto">
      <Reveal>
        <p className="max-w-2xl text-2xl font-medium leading-snug md:text-3xl">{c.lead}</p>
        <p className="label mt-4">
          <span className="text-accent">◉</span> {c.location}
        </p>
      </Reveal>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {rows.map((r, i) => {
          const missing = r.value.startsWith('TODO');
          const body = (
            <>
              <span className="label !text-accent">{r.label}</span>
              <span className="mt-3 block break-all font-mono text-sm">
                {missing ? <span className="todo">{c.missing}</span> : r.value.replace(/^https?:\/\/(www\.)?/, '').replace(/^mailto:/, '')}
              </span>
              {!missing && (
                <span aria-hidden className="mt-4 block font-mono text-accent transition-transform group-hover:translate-x-1">
                  →
                </span>
              )}
            </>
          );
          return (
            <li key={r.key}>
              <Reveal delay={i * 0.1} className="h-full">
                {missing ? (
                  <Card className="h-full p-5">{body}</Card>
                ) : (
                  <Card
                    as="a"
                    href={r.href}
                    {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group block h-full p-5"
                  >
                    {body}
                    {r.ext && <span className="sr-only"> ({t.ui.external})</span>}
                  </Card>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Footer() {
  const { t } = useSettings();
  return (
    <footer className="relative flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
      <p>
        © {new Date().getFullYear()} · {t.ui.footer}
      </p>
      <a href="#inicio" className="no-print hover:text-accent">
        ↑ {t.ui.backToTop}
      </a>
      <p className="w-full max-w-3xl font-sans text-xs normal-case leading-relaxed tracking-normal">{t.ui.privacy}</p>
    </footer>
  );
}
