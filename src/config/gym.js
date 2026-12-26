// Business details for PLAYGROUND, a fictional indoor entertainment and adventure center.
// Field names come from the Business Website master so content can move between designs.
export const gym = {
  id: 'playground',
  name: 'PLAYGROUND',
  logo: '',
  slogan: 'Gravity is\noptional.',
  description: 'Trampolines, climbing walls, a neon arcade and party rooms under one roof in Beirut. Come for an hour, stay for the whole afternoon.',
  introduction: 'PLAYGROUND is an indoor adventure center built for every kind of energy: toddlers taking their first bounce, teenagers chasing a new climbing route, and parents who end up on the dodgeball court anyway. Every court has a trained jump marshal, every visitor gets a safety briefing, and the café overlooks the action.',
  location: 'Beirut, LB',
  address: 'Corniche El Nahr, Beirut, Lebanon',
  timezone: 'Asia/Beirut',
  // Keep true for the portfolio demo: inquiries open a copyable preview and are never sent.
  demo: true,
  hero: {
    file: 'hero.webp',
    alt: 'Player doing a mid-air backflip during a dodgeball game on indoor trampolines',
  },
  contacts: {
    whatsapp: '',
    phone: '',
    instagram: '',
    directions: 'https://www.google.com/maps/search/?api=1&query=Corniche+El+Nahr%2C+Beirut',
  },
  inquiry: 'Hello PLAYGROUND, I’d like to book a visit.',
  membership: { monthlyPrice: null, currency: 'USD' }, // Master field; a null price keeps it hidden.
  sectionTitles: { facilities: 'Activities', gallery: 'Featured attractions' },
  sections: {
    facilities: true,
    schedule: true,
    offers: true,
    gallery: true,
    approach: true,
    highlights: true,
  },
};
