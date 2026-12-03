import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { Heart, Lab, Receipt, Tooth } from '../components/Icons'
import { clinic } from '../data/clinic'

// Replaces the old "Lab" section (client request). The in-house lab is now one of the reasons to choose the clinic.
const reasons = [
  { icon: Lab, title: 'In-house laboratory', text: 'Veneers, crowns and dentures are made on site, so you make fewer trips.' },
  { icon: Receipt, title: 'Clear, upfront prices', text: 'Our prices are posted, so you know the cost before you sit down.' },
  { icon: Tooth, title: 'Complete care', text: 'From cleanings and fillings to braces, dentures and veneers.' },
  { icon: Heart, title: 'Personalized care', text: 'We explain every step and plan treatment around you.' },
]

export default function AboutSection({ showLink = true }) {
  return (
    <section id="about" className="bg-navy py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-20">
        {/* TODO(client): temporary image; replace with a real clinic interior or team photo */}
        <img
          src="/images/lab.webp"
          alt="Dental technician shaping a zirconia crown in our in-house lab"
          width="600"
          height="560"
          loading="lazy"
          className="aspect-[600/560] w-full rounded-[32px] bg-brand object-cover"
        />

        <div>
          <SectionHeading eyebrow="About us" title="Your partner in oral wellness." italic="oral wellness." dark>
            {/* TODO(client): short clinic story — when they opened and who founded it */}
            The Institooth is a dental clinic and laboratory on Roxas Boulevard in Baclaran, Parañaque. Our dentists
            and lab technicians work under one roof to give you advanced treatments and personalized care.
          </SectionHeading>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {/* TODO(client): mission and vision wording */}
            <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-sparkle">Our mission</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                To give every patient advanced, affordable dental care in a place they feel at ease.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-sparkle">Our vision</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                A confident, healthy smile for every family in Parañaque and beyond.
              </p>
            </div>
          </div>

          <h3 className="mt-10 font-sans text-[15px] font-bold text-white">Why choose {clinic.shortName}</h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sparkle">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[16px] font-semibold text-white">{title}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-sky">{text}</span>
                </span>
              </li>
            ))}
          </ul>

          {showLink && (
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/about" className="btn-light">
                More about us
              </Link>
              <Link to="/about#dentists" className="btn border-[1.5px] border-white/40 text-white hover:bg-white/10">
                Meet our dentists
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
