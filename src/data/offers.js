// Party and group packages, using the master's offers format.
// Prices are fictional demonstration values. Set `active: false` to hide a package.
// `variant` picks the ticket colour: 'orange', 'blue' or 'purple'.
export const offers = [
  {
    id: 'jump-party', title: 'Jump Party',
    description: 'Ninety minutes on the trampolines, then the party room for cake, pizza and juice. A host runs the games and the safety briefing.',
    label: 'Ages 4–12 · up to 15 guests', price: 220, currency: 'USD',
    active: true, variant: 'orange', file: 'party-cake.webp', alt: 'Children around a birthday cake with candles and balloons',
    inquiry: 'Hello PLAYGROUND, I’d like to book the Jump Party package.',
  },
  {
    id: 'mega-party', title: 'Mega Party',
    description: 'Jump, climb and play: trampolines, a coached climbing session and arcade cards for every guest, plus a private party room with decorations.',
    label: 'Ages 6–16 · up to 25 guests', originalPrice: 420, price: 380, currency: 'USD',
    active: true, variant: 'blue', file: 'party-balloons.webp', alt: 'Boy holding a clear balloon at a lively birthday party',
    inquiry: 'Hello PLAYGROUND, I’d like to book the Mega Party package.',
  },
  {
    id: 'group-day', title: 'Group Day',
    description: 'For schools, teams and companies: a dodgeball tournament, climbing challenge and arcade finale, with snacks and a private area for your group.',
    label: 'Schools, teams & companies', active: true, variant: 'purple', file: 'party-confetti.webp',
    alt: 'Children throwing confetti during a celebration',
    inquiry: 'Hello PLAYGROUND, I’d like to plan a Group Day for my school, team or company.',
  },
];
