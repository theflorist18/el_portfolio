import { profile, intro, facts, experience, education, projectGroups, certifications, skills } from './content/portfolio.js'

const NAV = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['certifications', 'Certifications'],
  ['skills', 'Skills'],
]

const asset = (path) => import.meta.env.BASE_URL + path

function ExtLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  )
}

function Section({ id, title, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 ${className}`}>
      <h2 id={`${id}-title`} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tools and topics">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Timeline({ entries }) {
  return (
    <ol className="mt-6 space-y-8">
      {entries.map((e) => (
        <li key={e.title + e.org}>
          <p className="label">
            {e.start} – {e.end}
          </p>
          <h3 className="mt-1 text-lg font-semibold leading-snug">{e.title}</h3>
          <p className="text-muted">
            {e.org}
            {e.where && `, ${e.where}`}
          </p>
          {e.points.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {e.tags && (
            <div className="mt-3">
              <Tags items={e.tags} />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

function Writeups({ note, items }) {
  return (
    <article className="border-t border-line pt-6">
      <h4 className="text-lg font-semibold">CTF writeups</h4>
      <p className="mt-2 max-w-prose">{note}</p>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map((w) => (
          <li key={w.title} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-2.5">
            <span className="font-medium">{w.title}</span>
            <span className="label">
              {w.platform}, {w.level}
            </span>
            {w.href && (
              <ExtLink href={w.href} className="link ml-auto text-sm" aria-label={`${w.title} writeup`}>
                Writeup ↗
              </ExtLink>
            )}
          </li>
        ))}
      </ul>
    </article>
  )
}

function Project({ p }) {
  return (
    <article className="border-t border-line pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="text-lg font-semibold">{p.title}</h4>
        <p className="label">
          {p.kind}
          {p.year && `, ${p.year}`}
        </p>
      </div>
      <p className="mt-2 max-w-prose">{p.summary}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Tags items={p.tags} />
        {p.links?.map((l) => (
          <ExtLink key={l.href} href={l.href} className="link text-sm" aria-label={`${p.title}: ${l.label}`}>
            {l.label} ↗
          </ExtLink>
        ))}
      </div>
      {p.images && (
        <div className={`mt-5 grid gap-3 ${p.images.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {p.images.map((img) => (
            <ExtLink
              key={img.src}
              href={asset(img.src)}
              className="block overflow-hidden rounded-md border border-line"
              aria-label={`Open full-size image: ${img.alt}`}
            >
              <img
                src={asset(img.src)}
                alt={img.alt}
                width={img.size[0]}
                height={img.size[1]}
                loading="lazy"
                className="h-auto w-full"
              />
            </ExtLink>
          ))}
        </div>
      )}
    </article>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-20 focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
        <nav aria-label="Main" className="shell flex h-14 items-center justify-between gap-6">
          <a href="#" className="font-semibold">
            {profile.name}
          </a>
          <ul className="flex items-center gap-5 text-sm">
            {NAV.map(([id, label]) => (
              <li key={id} className="hidden sm:block">
                <a href={`#${id}`} className="text-muted hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="link">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="main" className="shell">
        <div className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_19rem] lg:gap-14">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
            <p className="mt-3 text-xl text-muted">{profile.title}</p>
            {intro.map((p) => (
              <p key={p} className="mt-5 max-w-prose text-lg">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                Email me
              </a>
              <ExtLink href={profile.linkedin} className="btn">
                LinkedIn
              </ExtLink>
              <ExtLink href={profile.github} className="btn">
                GitHub
              </ExtLink>
            </div>
          </div>

          <dl className="h-fit space-y-4 rounded-lg border border-line bg-surface p-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
                {f.detail && <dd className="text-sm text-muted">{f.detail}</dd>}
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-12 border-t border-line py-14 sm:py-16 md:grid-cols-2">
          <Section id="experience" title="Experience">
            <Timeline entries={experience} />
          </Section>
          <Section id="education" title="Education">
            <Timeline entries={education} />
          </Section>
        </div>

        <Section id="projects" title="Projects" className="border-t border-line py-14 sm:py-16">
          {projectGroups.map((g) => (
            <div key={g.id} className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">{g.title}</h3>
              <div className="mt-4 space-y-10">
                {g.projects.map((p) => (
                  <Project key={p.title} p={p} />
                ))}
                {g.writeups && <Writeups {...g.writeups} />}
              </div>
            </div>
          ))}
        </Section>

        <Section id="certifications" title="Certifications" className="border-t border-line py-14 sm:py-16">
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.id} className="rounded-lg border border-line p-4">
                <p className="font-medium leading-snug">{c.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {c.issuer}, issued {c.issued}, valid until {c.expires}
                </p>
                <p className="label mt-2 break-all">ID {c.id}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills" className="border-t border-line py-14 sm:py-16">
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-semibold">{s.group}</dt>
                <dd className="text-muted">{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact" className="border-t border-line py-14 sm:py-16">
          <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            <div>
              <dt className="label">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="link">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label">Phone and WhatsApp</dt>
              <dd>
                <ExtLink href={profile.whatsapp} className="link">
                  {profile.phone}
                </ExtLink>
              </dd>
            </div>
            <div>
              <dt className="label">LinkedIn</dt>
              <dd>
                <ExtLink href={profile.linkedin} className="link">
                  linkedin.com/in/netsakhwalewangko
                </ExtLink>
              </dd>
            </div>
            <div>
              <dt className="label">GitHub</dt>
              <dd>
                <ExtLink href={profile.github} className="link">
                  github.com/theflorist18
                </ExtLink>
              </dd>
            </div>
          </dl>
        </Section>
      </main>

      <footer className="shell flex flex-wrap justify-between gap-2 border-t border-line py-8 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#" className="hover:text-ink">
          Back to top ↑
        </a>
      </footer>
    </>
  )
}
