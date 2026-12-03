import { Link } from 'react-router-dom'
import { Check, Sparkle } from '../components/Icons'
import { clinic } from '../data/clinic'

// Entrance: text rises in line by line, the photo settles in, then the badge floats gently.
export default function Hero() {
  return (
    <section className="bg-cream" data-no-reveal>
      <div className="container-x grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pb-24 lg:pt-14">
        <div>
          <p className="eyebrow flex animate-rise items-center gap-2">
            <Sparkle className="h-3 w-3 text-sparkle" /> Baclaran, Parañaque · Clinic &amp; Laboratory
          </p>
          <h1 className="mt-6 animate-rise text-[48px] leading-[1.02] tracking-tight [animation-delay:120ms] md:text-[72px]">
            Your partner in <em className="text-brand">oral wellness.</em>
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-[18px] leading-relaxed text-muted [animation-delay:260ms]">{clinic.description}</p>
          <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:400ms]">
            <Link to="/book" className="btn-primary">
              Book an appointment
            </Link>
            <Link to="/#results" className="btn-secondary">
              See real results
            </Link>
          </div>
          <dl className="mt-10 grid max-w-md animate-rise grid-cols-2 divide-x divide-line border-t border-line pt-7 [animation-delay:540ms]">
            {[
              ['In-house', 'dental laboratory'],
              ['₱7,000', 'zirconia veneers, per tooth'],
            ].map(([n, l]) => (
              <div key={l} className="pr-6 [&+&]:pl-6 md:[&+&]:pl-8">
                <dt className="sr-only">{l}</dt>
                <dd className="font-serif text-[26px] leading-tight text-navy md:text-[30px]">{n}</dd>
                <dd className="mt-1.5 text-[13px] leading-snug text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -right-6 -top-8 hidden h-52 w-52 animate-breathe rounded-full bg-sky/40 lg:block" aria-hidden="true" />
          {/* TODO(client): temporary image; replace with a real clinic or patient photo */}
          <img
            src="/images/hero.webp"
            alt="Smiling patient at The Institooth Dental Clinic"
            width="600"
            height="514"
            fetchpriority="high"
            className="relative aspect-[600/660] w-full animate-settle rounded-[32px] bg-ice object-cover [animation-delay:150ms]"
          />
          <div className="hero-badge absolute -left-4 bottom-8 flex items-center gap-3.5 rounded-2xl bg-white px-5 py-4 shadow-[0_16px_40px_rgba(11,58,69,0.14)] md:-left-12">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ice text-brand">
              <Check />
            </span>
            <span>
              <span className="block text-[15px] font-bold text-navy">Book online, any time</span>
              <span className="block text-[13px] text-muted">Pick a service, date and time</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
