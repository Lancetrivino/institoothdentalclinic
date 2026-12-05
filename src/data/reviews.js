// Patient reviews. Copy REAL reviews from the clinic's Facebook or Google page.
// Use first name or first name + last initial only. Don't invent reviews.
// Set sample: true for placeholders; they always show a "Sample" tag.

// TODO(client): set to false (or replace the samples with real reviews) before the official launch.
// While true, the sample reviews also appear on the live site, still tagged "Sample".
export const showSamplesOnLive = true

export const reviews = [
  { name: 'Andrea M.', service: 'Zirconia Veneers', source: 'Facebook', rating: 5, quote: 'I was nervous about getting veneers, but the team explained every step and the result looks so natural. I finally smile with confidence in photos.', sample: true },
  { name: 'Carlo R.', service: 'Dentures', source: 'Google', rating: 5, quote: 'My new dentures fit comfortably from day one. Fast turnaround thanks to their own lab, and the staff were very patient with all my questions.', sample: true },
  { name: 'Bea S.', service: 'Cleaning', source: 'Facebook', rating: 5, quote: 'Gentle, thorough cleaning in a clean and calm clinic. Easy to book online and they were right on time. Highly recommended!', sample: true },
]
