import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { priceBoard, peso } from '../data/services'
import { clinic } from '../data/clinic'

export default function PriceList() {
  return (
    <>
      <PageHeader eyebrow="Price list" title="Clear prices, upfront." italic="upfront." crumbs={[{ label: 'Price list' }]}>
        Our current prices for The Institooth Dental Clinic. Your dentist will confirm the final cost after your
        consultation.
      </PageHeader>
      <section className="bg-white py-16 md:py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {priceBoard.map((g) => (
            <div key={g.title} className="rounded-3xl border border-line p-7 md:p-9">
              <h2 className="text-[28px]">{g.title}</h2>
              <table className="mt-5 w-full text-left text-[15px]">
                <caption className="sr-only">{g.title} prices</caption>
                <tbody>
                  {g.items.map(([name, amount, unit]) => (
                    <tr key={name} className="border-t border-line">
                      <th scope="row" className="py-3 pr-4 font-medium text-ink">{name}</th>
                      <td className="whitespace-nowrap py-3 text-right font-semibold text-navy">
                        {g.from && <span className="mr-1 text-[13px] font-normal text-muted">starts at</span>}
                        {peso(amount)}
                        {(unit || g.unit) && (
                          <span className="text-[13px] font-normal text-muted"> / {unit || g.unit}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <div className="container-x mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-ice p-7 md:flex-row md:items-center md:p-9">
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">
            Prices are subject to change. Questions about a treatment? Call us at{' '}
            <a href={clinic.phoneHref} className="font-semibold text-navy">{clinic.phone}</a>.
          </p>
          <Link to="/book" className="btn-primary">Book an appointment</Link>
        </div>
      </section>
    </>
  )
}
