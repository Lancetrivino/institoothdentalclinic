// Clinic details shown across the site. Edit here, not in the components.

export const clinic = {
  name: 'The Institooth Dental Clinic',
  shortName: 'The Institooth',
  tagline: 'Your partner in oral wellness',
  description:
    'Advanced treatments and personalized care for your unique smile, from routine cleanings to zirconia veneers made in our own lab.',
  address: {
    line1: 'Chateau De Baie GF, 149 Roxas Blvd.',
    line2: 'Baclaran, Parañaque City',
  },
  phone: '+63 908 890 1870',
  phoneHref: 'tel:+639088901870',
  email: 'thedentalinstitooth@gmail.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=149+Roxas+Blvd+Baclaran+Paranaque+City',
  mapEmbedUrl:
    'https://www.google.com/maps?q=149+Roxas+Blvd+Baclaran+Paranaque+City&output=embed',
  social: {
    facebook: 'https://www.facebook.com/theinstitoothdentalclinic',
    instagram: 'https://www.instagram.com/theinstitoothdentalclinic/',
    tiktok: 'https://www.tiktok.com/@thedentalinstitooth',
  },
  facebookFollowers: '44K+',
  // TODO(client): confirm real clinic hours. Shown on the site AND used to build booking slots.
  hoursLabel: 'Monday – Saturday · hours to be confirmed',
}

// Booking rules. TODO(client): confirm opening days, hours, slot length and how many patients per slot.
export const bookingConfig = {
  openDays: [1, 2, 3, 4, 5, 6], // 0 = Sunday ... 6 = Saturday
  openTime: '09:00',
  closeTime: '17:00',
  slotMinutes: 60,
  patientsPerSlot: 1,
  daysAhead: 30, // how far ahead patients can book
}
