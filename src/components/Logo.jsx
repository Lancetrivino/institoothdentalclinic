import { Link } from 'react-router-dom'

// Simple wordmark until the clinic sends their logo file (SVG/PNG). TODO(client): replace with official logo.
export default function Logo({ light = false }) {
  const stroke = light ? '#FFFFFF' : '#0B3A45'
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="The Institooth Dental Clinic, home">
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M10 4c-4 0-7 3.4-7 8.2 0 4.3 1.6 7.4 2.9 11 1.1 3 1.6 8.8 4.3 8.8 2.6 0 2.8-5.7 4-8.6.7-1.7 1.6-2.4 3.8-2.4s3.1.7 3.8 2.4c1.2 2.9 1.4 8.6 4 8.6 2.7 0 3.2-5.8 4.3-8.8 1.3-3.6 2.9-6.7 2.9-11C33 7.4 30 4 26 4c-3.2 0-5 1.8-8 1.8S13.2 4 10 4z"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="leading-none">
        <span className={`block font-serif text-[21px] font-semibold ${light ? 'text-white' : 'text-navy'}`}>
          The Institooth
        </span>
        <span className={`mt-1 block text-[9px] font-bold tracking-[0.14em] ${light ? 'text-sky' : 'text-brand'}`}>
          DENTAL CLINIC &amp; LABORATORY
        </span>
      </span>
    </Link>
  )
}
