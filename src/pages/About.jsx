import PageHeader from '../components/PageHeader'
import AboutSection from '../sections/AboutSection'
import Dentists from '../sections/Dentists'
import Testimonials from '../sections/Testimonials'
import Reviews from '../sections/Reviews'
import BookCta from '../sections/BookCta'

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About us" title="A clinic and lab under one roof." italic="under one roof." crumbs={[{ label: 'About us' }]}>
        Get to know The Institooth: our story, our team and why patients trust us with their smiles.
      </PageHeader>
      <AboutSection showLink={false} />
      <Dentists />
      <Testimonials />
      <Reviews />
      <BookCta />
    </>
  )
}
