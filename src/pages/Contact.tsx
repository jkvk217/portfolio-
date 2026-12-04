import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'

import { Card } from '../components/Card'
import { Holo } from '../components/Holo'
import { OpenToPanel } from '../components/OpenToPanel'
import { useToast } from '../components/Overlay'
import { PageHero } from '../components/Nav'
import { CONTACT, SITE, emailLink } from '../data'
import { useDocumentTitle } from '../lib/storage'

export function Contact() {
  useDocumentTitle('Contact')
  const toast = useToast()
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      toast('Email address copied')
    } catch {
      toast(SITE.email)
    }
  }
  return (
    <div className="grid gap-2 p-2">
      <PageHero title={CONTACT.title} eyebrow={CONTACT.eyebrow} intro={CONTACT.intro} art={<Holo kind="cloud" motion />} />

      <div className="grid gap-2 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <Card className="grid gap-10 p-6 sm:p-10">
          <div>
            <div className="flex items-center gap-3">
              <p className="caps text-muted">Email</p>
              <button
                type="button"
                onClick={copyEmail}
                className="caps rounded-full border border-line-strong px-3 py-1.5 transition-colors hov:border-violet hov:text-violet"
              >
                Copy
              </button>
            </div>
            <a
              href={emailLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-10 items-center text-[clamp(1.4rem,1rem+1.6vw,2.6rem)] leading-[1.1] tracking-[-0.04em] break-all text-ink transition-colors hov:text-violet"
            >
              {SITE.email}
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="caps text-muted">Phone</p>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="mt-2 flex min-h-10 items-center gap-2 font-medium transition-colors hov:text-violet">
                <Phone className="size-4 text-violet" aria-hidden />
                {SITE.phone}
              </a>
            </div>
            <div>
              <p className="caps text-muted">Location</p>
              <p className="mt-2 flex min-h-10 items-center gap-2 font-medium">
                <MapPin className="size-4 text-violet" aria-hidden />
                {SITE.address.join(', ')}
              </p>
            </div>
          </div>
          <div className="border-t border-line pt-8">
            <p className="caps text-muted">Availability</p>
            <p className="mt-2 max-w-md text-ink-2">
              {SITE.hours}. Available on site around Springfield, Illinois. Weekday mornings are the easiest time to reach me.
            </p>
            <a
              href={emailLink('Hello Jack')}
              target="_blank"
              rel="noreferrer"
              className="round mt-6 inline-flex min-h-14 items-center gap-2 rounded-full bg-violet px-7 font-medium text-white transition-colors hov:bg-violet-deep"
            >
              <Mail className="size-5" aria-hidden />
              Email Jack
              <ArrowRight className="size-5" aria-hidden />
            </a>
          </div>
        </Card>

        <div className="grid gap-2">
          <Card className="p-6 sm:p-8">
            <h2 className="caps text-muted">Elsewhere</h2>
            <ul className="mt-3 divide-y divide-line">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex min-h-12 items-center justify-between gap-4 font-medium transition-colors hov:text-violet"
                  >
                    {s.label}
                    <ArrowRight className="size-4 text-muted" aria-hidden />
                  </a>
                </li>
              ))}
              <li>
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="flex min-h-12 items-center justify-between gap-4 font-medium transition-colors hov:text-violet">
                  Phone
                  <span className="text-sm font-normal text-muted">{SITE.phone}</span>
                </a>
              </li>
            </ul>
          </Card>
        </div>
      </div>

      <OpenToPanel columns={4} />
    </div>
  )
}
