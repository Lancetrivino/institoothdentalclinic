import SectionHeading from '../components/SectionHeading'
import { Play } from '../components/Icons'
import { clinic } from '../data/clinic'
import { testimonials } from '../data/testimonials'

const SLOTS = 4
const tiktokVideos = testimonials.filter((t) => t.type === 'tiktok')

// TikTok's official player. Never autoplays; loads only when scrolled near.
function TikTokEmbed({ id, name, service }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-navy">
      <iframe
        src={`https://www.tiktok.com/player/v1/${id}?music_info=0&description=0&rel=0&autoplay=0`}
        className="aspect-[9/16] w-full"
        loading="lazy"
        allow="encrypted-media; fullscreen; picture-in-picture; web-share"
        allowFullScreen
        title={`${name}: ${service} at ${clinic.shortName} (TikTok video)`}
      />
    </div>
  )
}

export default function Testimonials() {
  const placeholders = Math.max(SLOTS - tiktokVideos.length, 0)
  return (
    <section id="testimonials" className="bg-white py-20 md:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Patient stories" title="Hear it from our patients." italic="our patients.">
            Real smiles, shared by our patients on TikTok.
          </SectionHeading>
          <a href={clinic.social.tiktok} target="_blank" rel="noreferrer" className="font-semibold text-brand hover:underline">
            Watch more on TikTok →
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {tiktokVideos.map((v) => (
            <figure key={v.id}>
              <TikTokEmbed {...v} />
              <figcaption className="mt-4">
                <p className="text-[15px] font-semibold text-navy">{v.service}</p>
                <a
                  href={`https://www.tiktok.com/${v.creator}/video/${v.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-[13px] text-muted transition-colors hover:text-brand"
                >
                  {v.name} · {v.creator}
                </a>
              </figcaption>
            </figure>
          ))}
          {Array.from({ length: placeholders }, (_, i) => (
            // On phones only the first placeholder shows.
            <figure key={`soon-${i}`} className={i > 0 ? 'hidden sm:block' : ''}>
              <div className="flex aspect-[9/16] items-center justify-center rounded-2xl bg-brand/90" aria-hidden="true">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-navy">
                  <Play className="ml-1 h-6 w-6" />
                </span>
              </div>
              <figcaption className="mt-4 text-[15px] font-semibold text-muted">More patient stories coming soon</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
