import SectionHeading from '../components/SectionHeading'
import ImagePlaceholder from '../components/ImagePlaceholder'

// TODO(client): real dentist names, credentials (DMD, specialty) and photos.
const dentists = [
  { name: 'Dr. Full Name, DMD', specialty: 'Cosmetic Dentistry' },
  { name: 'Dr. Full Name, DMD', specialty: 'Prosthodontics' },
  { name: 'Dr. Full Name, DMD', specialty: 'General Dentistry' },
]

export default function Dentists() {
  return (
    <section id="dentists" className="bg-cream py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our team" title="Meet your dentists." italic="dentists." />
          <p className="max-w-md text-[17px] leading-relaxed text-muted">
            Licensed dentists who take the time to explain every step before we begin.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dentists.map((d, i) => (
            <figure key={i}>
              <ImagePlaceholder label="Dentist portrait" className="aspect-[400/460] w-full rounded-3xl" />
              <figcaption className="mt-5">
                <p className="font-serif text-[24px] text-navy">{d.name}</p>
                <p className="text-[15px] text-muted">{d.specialty}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
