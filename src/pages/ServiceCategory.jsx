import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import BookCta from '../sections/BookCta'
import NotFound from './NotFound'
import { ArrowRight } from '../components/Icons'
import { categories, findCategory, peso, servicePath } from '../data/services'

export default function ServiceCategory() {
  const { slug } = useParams()
  const category = findCategory(slug)
  if (!category) return <NotFound />

  return (
    <>
      <PageHeader eyebrow="Services" title={category.name} crumbs={[{ label: 'Services' }, { label: category.name }]}>
        {category.blurb}
      </PageHeader>

      <section className="bg-white py-16 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">All services</p>
            <ul className="mt-4 space-y-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/services/${c.slug}`}
                    className={`block rounded-xl px-3 py-2 text-[15px] ${
                      c.slug === slug ? 'bg-ice font-semibold text-navy' : 'text-ink hover:bg-cream'
                    }`}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/prices" className="block px-3 py-2 text-[15px] font-semibold text-brand">
                  Price list →
                </Link>
              </li>
            </ul>
          </aside>

          <div className="space-y-6">
            {category.services.map((s) => (
              <article key={s.slug} id={s.slug} className="rounded-3xl border border-line p-7 md:p-9">
                <div className="flex flex-col justify-between gap-6 md:flex-row">
                  <div className="max-w-xl">
                    <h2 className="text-[28px] leading-tight md:text-[32px]">
                      <Link to={servicePath(slug, s.slug)} className="transition-colors hover:text-brand">{s.name}</Link>
                    </h2>
                    <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.description}</p>
                    <Link
                      to={servicePath(slug, s.slug)}
                      className="group mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand"
                    >
                      Read more: benefits, what to expect and FAQs
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-lux group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <Link to={`/book?service=${s.slug}`} className="btn-primary self-start whitespace-nowrap">
                    Book this
                  </Link>
                </div>
                <table className="mt-6 w-full text-left text-[15px]">
                  <caption className="sr-only">{s.name} prices</caption>
                  <tbody>
                    {s.prices.map((p) => (
                      <tr key={p.label} className="border-t border-line">
                        <th scope="row" className="py-3 font-medium text-ink">{p.label}</th>
                        <td className="py-3 text-right font-semibold text-navy">
                          {p.from && <span className="mr-1 text-[13px] font-normal text-muted">starts at</span>}
                          {peso(p.amount)}
                          {s.unit && <span className="text-[13px] font-normal text-muted"> / {s.unit}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
            <p className="text-[13px] text-muted">
              Final cost depends on your consultation. Prices are subject to change.
            </p>
          </div>
        </div>
      </section>
      <BookCta />
    </>
  )
}
