import { ArrowRight, Download } from 'lucide-react'

import { Reveal, Stat } from '../components/Bits'
import { ButtonLink, buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { ExperienceRow } from '../components/ExperienceRow'
import { Holo } from '../components/Holo'
import { PageHero } from '../components/Nav'
import { CASES, EXPERIENCE, HOME, RESUME_PDF } from '../data'
import { useDocumentTitle } from '../lib/storage'

export function Experience() {
  useDocumentTitle('Experience')
  return (
    <div className="grid gap-2 p-2">
      <PageHero
        title={['My', 'experience']}
        eyebrow={`${EXPERIENCE.length} roles since 2007`}
        intro="Retail counters, repair benches, an insurance service desk, a virtual call centre, a printer help desk and a brand ambassador floor. The same job in different clothes: find the problem, explain it clearly, close it properly."
        art={<Holo kind="cloud" motion />}
      />

      <Card as="section" aria-label="Experience in numbers" tone="night" className="grid grid-cols-3 gap-8 p-6 sm:p-8">
        {HOME.stats.map((s) => (
          <Stat key={s.label.join(' ')} value={s.value} label={s.label} align="left" tone="light" />
        ))}
      </Card>

      <Card as="section" aria-labelledby="cases-title" className="p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="caps text-violet">Case studies</p>
            <h2 id="cases-title" className="display mt-3 text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-[0.9]">
              Three problems, three fixes
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted">Short accounts, taken from the roles below.</p>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {CASES.map((c, i) => (
            <li key={c.id} className="border-t border-line pt-5">
              <p className="caps text-violet tabular-nums">0{i + 1}</p>
              <h3 className="mt-2 text-lg leading-tight font-medium tracking-[-0.03em] text-balance">{c.title}</h3>
              <p className="caps mt-1.5 text-muted">{c.company}</p>
              <p className="mt-3 text-[15px] leading-snug text-ink-2">{c.problem}</p>
              <p className="mt-2 text-[15px] leading-snug text-ink-2">{c.action}</p>
              <p className="mt-2 text-[15px] leading-snug text-ink">{c.result}</p>
            </li>
          ))}
        </ul>
      </Card>

      <ul className="grid gap-2">
        {EXPERIENCE.map((role, i) => (
          <li key={`${role.company}-${role.dates}`}>
            <Reveal delay={(i % 3) * 0.05}>
              <Card as="section" aria-label={`${role.title} at ${role.company}`}>
                <ExperienceRow role={role} detailed />
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>

      <Card className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <p className="display text-[clamp(1.8rem,1.4rem+1.4vw,2.6rem)] leading-[0.95]">Want the short version?</p>
          <p className="mt-2 max-w-md text-muted">Download the one-page CV, or email me for references and the long version.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={RESUME_PDF} download className={buttonClass('violet', 'lg')}>
            <Download className="size-5" aria-hidden />
            <span>Download CV (PDF)</span>
          </a>
          <ButtonLink to="/contact" variant="outline" size="lg" iconRight={<ArrowRight className="size-5" aria-hidden />}>
            Get in touch
          </ButtonLink>
        </div>
      </Card>
    </div>
  )
}
