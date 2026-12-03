import PageHeader from '../components/PageHeader'
import Location from '../sections/Location'
import { clinic } from '../data/clinic'
import { Mail, Phone, Pin } from '../components/Icons'

export default function Contact() {
  const cards = [
    { icon: Phone, title: 'Call or text', value: clinic.phone, href: clinic.phoneHref },
    { icon: Mail, title: 'Email', value: clinic.email, href: `mailto:${clinic.email}` },
    { icon: Pin, title: 'Visit', value: `${clinic.address.line1}, ${clinic.address.line2}`, href: clinic.mapsUrl },
  ]
  return (
    <>
      <PageHeader eyebrow="Contact" title="We’re here to help." italic="help." crumbs={[{ label: 'Contact' }]}>
        Call, message or visit us in Baclaran. You can also book online any time.
      </PageHeader>
      <section className="bg-cream pb-16">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, value, href }) => (
            <a
              key={title}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="rounded-3xl border border-line bg-white p-7 transition hover:border-brand"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-brand">
                <Icon />
              </span>
              <p className="mt-4 text-[13px] font-bold uppercase tracking-[0.12em] text-muted">{title}</p>
              <p className="mt-1 text-[16px] font-semibold text-navy">{value}</p>
            </a>
          ))}
        </div>
      </section>
      <Location />
    </>
  )
}
