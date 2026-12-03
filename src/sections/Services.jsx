import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { ArrowRight } from '../components/Icons'
import { categories, servicePath } from '../data/services'

const featured = [
  {
    tag: 'Most requested',
    title: 'Zirconia Veneers',
    text: 'Thin, natural-looking shells that fix chips, gaps and stains. Also available in Direct, Ceramage and EMAX.',
    price: '₱7,000 / tooth',
    priceNote: 'Zirconia · from ₱2,000 for direct',
    to: servicePath('cosmetic-dentistry', 'veneers'),
    image: '/images/veneers-smile.webp',
    alt: 'Close-up of a bright, even smile',
  },
  {
    tag: 'Made in our lab',
    title: 'Zirconia Crowns & Bridges',
    text: 'Strong, tooth-coloured crowns that restore broken or missing teeth and match the shade of your smile.',
    price: '₱7,500 / tooth',
    priceNote: 'Zirconia · from ₱1,500 for PMMA',
    to: servicePath('prosthodontics', 'crowns-and-bridge'),
    image: '/images/crowns.webp',
    alt: 'Zirconia crowns and a bridge made in our lab',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Services" title="Smile makeovers, made in-house." italic="made in-house." />
          <div className="max-w-md">
            <p className="text-[17px] leading-relaxed text-muted">
              Our clinic and dental laboratory work side by side, so your veneers and crowns are designed, made and
              fitted under one roof.
            </p>
            <Link to="/prices" className="btn-secondary mt-5">
              View price list
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {featured.map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="group overflow-hidden rounded-3xl border border-line bg-white transition duration-500 ease-lux hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(11,58,69,0.12)]"
            >
              <div className="overflow-hidden">
                {/* Slow zoom on hover; the wrapper clips it. TODO(client): temporary images */}
                <img
                  src={f.image}
                  alt={f.alt}
                  width="610"
                  height="340"
                  loading="lazy"
                  className="aspect-[612/340] w-full bg-ice object-cover transition duration-[1200ms] ease-lux group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-7 md:p-9">
                <span className="inline-block rounded-full bg-ice px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-brand">
                  {f.tag}
                </span>
                <h3 className="mt-4 text-[30px] leading-tight md:text-[34px]">{f.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{f.text}</p>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p className="text-[13px] text-muted">{f.priceNote}</p>
                    <p className="text-[22px] font-bold text-navy">{f.price}</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-[15px] font-semibold text-brand">
                    Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Link key={c.slug} to={`/services/${c.slug}`} className="group rounded-2xl bg-cream p-7 transition duration-500 ease-lux hover:-translate-y-1 hover:bg-ice">
              <p className="font-serif text-[20px] italic text-brand">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 font-sans text-[18px] font-semibold text-navy">{c.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{c.blurb}</p>
              <p className="mt-4 text-[13px] font-semibold text-brand">
                {c.services.map((s) => s.name.replace(/ \(.*\)/, '')).join(' · ')}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
