// How a party works. Optional addition: remove the steps or set
// `sections.approach: false` in src/config/gym.js to hide the party plan.
export const approach = {
  title: 'Your party plan',
  statement: 'You bring the birthday. We handle everything else.',
  steps: [
    { id: 'pick', title: 'Pick a package', description: 'Choose a party, send us the date and the number of guests, and we hold the slot for you.' },
    { id: 'arrive', title: 'Arrive and gear up', description: 'Your host meets you at the door with grip socks, wristbands and a quick safety briefing.' },
    { id: 'play', title: 'Jump, climb, play', description: 'Guests get the courts, walls and arcade while the host keeps the games and the timing moving.' },
    { id: 'celebrate', title: 'Cake and candles', description: 'The party room is set and decorated. You light the candles; we clean up afterwards.' },
  ],
};
