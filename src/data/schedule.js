// Opening hours and sessions in Beirut time. Index 0 is Sunday.
// Each session is shown in the Sessions section, and the live status names the current one.
const littleJumpers = { id: 'little-jumpers', name: 'Little Jumpers', start: '12:00', end: '14:00', description: 'Ages 2–6 with a grown-up. Softer courts, slower pace.' };

const weekday = {
  opens: '12:00', closes: '21:00',
  sessions: [
    littleJumpers,
    { id: 'open-jump', name: 'Open Jump', start: '14:00', end: '21:00', description: 'All zones open for every age.' },
  ],
};

const friday = {
  opens: '12:00', closes: '23:00',
  sessions: [
    littleJumpers,
    { id: 'open-jump', name: 'Open Jump', start: '14:00', end: '19:00', description: 'All zones open for every age.' },
    { id: 'glow-night', name: 'Glow Night', start: '19:00', end: '23:00', description: 'Lights down, UV on, music up. Ages 12 and over.' },
  ],
};

const saturday = {
  opens: '10:00', closes: '23:00',
  sessions: [
    { id: 'open-jump', name: 'Open Jump', start: '10:00', end: '19:00', description: 'All zones open for every age.' },
    { id: 'glow-night', name: 'Glow Night', start: '19:00', end: '23:00', description: 'Lights down, UV on, music up. Ages 12 and over.' },
  ],
};

const sunday = {
  opens: '10:00', closes: '21:00',
  sessions: [
    { id: 'family-morning', name: 'Family Morning', start: '10:00', end: '13:00', description: 'Calmer courts for families with younger children.' },
    { id: 'open-jump', name: 'Open Jump', start: '13:00', end: '21:00', description: 'All zones open for every age.' },
  ],
};

export const schedule = [sunday, weekday, weekday, weekday, weekday, friday, saturday];
