import { SITE, EXPERIENCE, ABOUT, TOOL_GROUPS } from '../data'
import { useDocumentTitle } from '../lib/storage'

/**
 * A plain, print-first document version of the resume, served at /resume.
 * It exists so the site can print (or export) a clean paper CV: no hero art,
 * no chrome objects, no animation. `public/resume.pdf` is generated from it by
 * `npm run resume:pdf` (scripts/make-resume-pdf.mjs).
 */
export function ResumePrint() {
  useDocumentTitle('Resume')
  const linkedin = SITE.socials.find((s) => s.label === 'LinkedIn')?.href.replace(/^https?:\/\//, '')
  return (
    <div className="mx-auto max-w-[52rem] px-6 py-10 print:max-w-none print:px-0 print:py-0">
      <div className="mb-6 flex flex-wrap items-center gap-4 print:hidden">
        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download
          className="round inline-flex min-h-11 items-center rounded-full bg-violet px-5 font-medium text-white"
        >
          Download PDF
        </a>
        <a href={import.meta.env.BASE_URL} className="text-sm font-medium text-muted underline-offset-4 hover:underline">
          Back to the site
        </a>
      </div>

      <header className="border-b border-line pb-5 print:pb-3">
        <h1 className="display text-[clamp(2rem,1.4rem+2vw,3rem)]">{SITE.name}</h1>
        <p className="mt-2 text-ink-2">{SITE.tagline}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li>{SITE.address.join(', ')}</li>
          <li>
            <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
          </li>
          <li>{SITE.email}</li>
          {linkedin && <li>{linkedin}</li>}
        </ul>
      </header>

      <section className="mt-6 print:mt-3" aria-labelledby="resume-summary">
        <h2 id="resume-summary" className="caps text-muted">
          Summary
        </h2>
        <p className="mt-2 leading-relaxed text-ink-2">{ABOUT.intro}</p>
      </section>

      <section className="mt-8 print:mt-4" aria-labelledby="resume-experience">
        <h2 id="resume-experience" className="caps text-muted">
          Experience
        </h2>
        <ul className="mt-3">
          {EXPERIENCE.map((role) => (
            <li key={`${role.company}-${role.dates}`} className="break-inside-avoid border-b border-line py-4 first:pt-1 print:py-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[17px] leading-tight font-medium tracking-[-0.02em]">{role.title}</h3>
                <p className="caps shrink-0 text-muted tabular-nums">{role.dates}</p>
              </div>
              <p className="mt-1 text-sm font-medium">
                {role.company} · {role.location}
              </p>
              <p className="mt-2 text-[15px] text-ink-2">{role.summary}</p>
              <ul className="mt-2 grid list-disc gap-1 pl-5 text-[14px] text-ink-2">
                {role.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 break-inside-avoid print:mt-4" aria-labelledby="resume-education">
        <h2 id="resume-education" className="caps text-muted">
          Education
        </h2>
        <ul className="mt-3 grid gap-2">
          {ABOUT.education.map((e) => (
            <li key={e.programme}>
              <p className="font-medium">{e.programme}</p>
              <p className="text-sm text-ink-2">
                {e.school} · {e.location} · {e.dates}
              </p>
            </li>
          ))}
          <li>
            <p className="font-medium">{ABOUT.study.title}</p>
            <p className="text-sm text-ink-2">{ABOUT.study.body}</p>
          </li>
        </ul>
      </section>

      <section className="mt-8 break-inside-avoid print:mt-4" aria-labelledby="resume-certifications">
        <h2 id="resume-certifications" className="caps text-muted">
          Licences and certifications
        </h2>
        <ul className="mt-3 grid gap-1">
          {ABOUT.certifications.map((c) => (
            <li key={c.name} className="flex items-baseline justify-between gap-4">
              <span>{c.name}</span>
              <span className="caps text-muted tabular-nums">{c.dates}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 break-inside-avoid print:mt-4" aria-labelledby="resume-tools">
        <h2 id="resume-tools" className="caps text-muted">
          Systems and tools
        </h2>
        <div className="mt-2 grid gap-1.5 text-[15px] text-ink-2">
          {TOOL_GROUPS.map((group) => (
            <p key={group.label}>
              <span className="text-muted">{group.label}: </span>
              {group.items.join(' · ')}
            </p>
          ))}
        </div>
      </section>

      <p className="mt-8 border-t border-line pt-4 text-sm text-muted">References available on request.</p>
    </div>
  )
}
