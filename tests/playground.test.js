import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { gym } from '../src/config/gym.js';
import { theme } from '../src/config/theme.js';
import { gallery } from '../src/data/gallery.js';
import { offers } from '../src/data/offers.js';
import { schedule } from '../src/data/schedule.js';
import { approach } from '../src/data/approach.js';
import { highlights } from '../src/data/highlights.js';
import { facilities } from '../src/data/facilities.js';
import { heroFrames, introPhotos } from '../src/assets/decor.js';
import { getGymStatus } from '../src/utils/openingHours.js';
import { getActiveOffers } from '../src/utils/offers.js';
import { getInquiry } from '../src/utils/whatsapp.js';
import { filterProjects, getProjectInquiry, projectMeta, projectTypes } from '../src/utils/projects.js';

const photoExists = (file) => existsSync(new URL('../src/assets/images/' + file, import.meta.url));
const attractions = gallery.filter((entry) => entry.title);
const moments = gallery.filter((entry) => !entry.title);
// Percentages and "500+ visitors" style claims must come from the real client, not the demo.
const statistic = /\d+\s*(%|\+)/;

test('gallery splits into featured attractions and photo-only moments', () => {
  assert.ok(attractions.length >= 3, 'at least three attractions');
  assert.ok(moments.length >= 3, 'at least three moments');
  for (const attraction of attractions) {
    for (const field of ['type', 'description']) assert.ok(attraction[field]?.trim(), attraction.id + ' ' + field);
    if (attraction.location != null) assert.ok(attraction.location.trim(), attraction.id);
  }
  // Moments are plain master gallery entries: only id, file and alt.
  for (const moment of moments) assert.deepEqual(Object.keys(moment).sort(), ['alt', 'file', 'id']);
  assert.equal(new Set(attractions.map(({ title }) => title)).size, attractions.length);
});

test('attraction filters, captions and inquiries', () => {
  const types = projectTypes(attractions);
  assert.deepEqual(types, ['Jump', 'Climb', 'Play']);
  for (const type of types) assert.ok(filterProjects(attractions, type).every((entry) => entry.type === type));
  assert.equal(filterProjects(attractions, '').length, attractions.length);
  assert.equal(projectMeta(attractions[0]), 'Jump · Ground floor');

  const draft = getProjectInquiry(gym, attractions[0], { reference: 'Attraction', closing: 'I’d love to try this one.' });
  assert.match(draft.message, new RegExp('^Attraction: ' + attractions[0].title));
  assert.ok(draft.message.includes(gym.inquiry));
  assert.equal(draft.url, null, 'demo inquiries are never sent');
  // The default wording used by NORTHLINE and APEX is unchanged.
  assert.match(getProjectInquiry(gym, attractions[0]).message, /^Project reference: .+\n.+ I’m interested in something similar\.$/);
});

test('party packages are active, priced consistently and name themselves in the inquiry', () => {
  const now = new Date('2026-12-23T12:00:00Z');
  assert.equal(getActiveOffers(offers, gym.timezone, now).length, offers.length);
  for (const offer of offers) {
    assert.ok(['orange', 'blue', 'purple'].includes(offer.variant), offer.id + ' variant');
    assert.ok(offer.label?.trim(), offer.id + ' label');
    assert.ok(offer.inquiry.includes(gym.name), offer.id + ' inquiry');
    if (offer.price != null) assert.equal(offer.currency, 'USD');
    const draft = getInquiry(gym, offer);
    assert.equal(draft.message, `Offer: ${offer.title}\n${offer.inquiry}`);
    assert.equal(draft.url, null);
  }
});

test('sessions cover each open day and the live status names the current session', () => {
  for (const [day, hours] of schedule.entries()) {
    assert.ok(hours, 'PLAYGROUND opens every day: ' + day);
    assert.ok(hours.sessions.length > 0, 'day ' + day + ' lists its sessions');
    assert.equal(hours.sessions[0].start, hours.opens, 'first session starts at opening, day ' + day);
    assert.equal(hours.sessions.at(-1).end, hours.closes, 'last session ends at closing, day ' + day);
  }
  // Friday 20:00 in Beirut is Glow Night; Monday 12:30 is Little Jumpers; 09:00 is before opening.
  assert.equal(getGymStatus(schedule, gym.timezone, new Date('2026-12-25T20:00:00+02:00')).session.id, 'glow-night');
  assert.equal(getGymStatus(schedule, gym.timezone, new Date('2026-12-21T12:30:00+02:00')).session.id, 'little-jumpers');
  assert.equal(getGymStatus(schedule, gym.timezone, new Date('2026-12-21T09:00:00+02:00')).isOpen, false);
});

test('party plan and "Why visit" content are complete and free of invented statistics', () => {
  assert.ok(approach.title.trim() && approach.statement.trim());
  assert.equal(new Set(approach.steps.map(({ id }) => id)).size, approach.steps.length);
  for (const step of approach.steps) assert.ok(step.title.trim() && step.description.trim(), step.id);
  if (approach.file) assert.ok(photoExists(approach.file));

  assert.ok(highlights.title.trim());
  assert.equal(new Set(highlights.items.map(({ id }) => id)).size, highlights.items.length);
  for (const item of highlights.items) {
    assert.ok(item.title.trim() && item.description.trim(), item.id);
    assert.doesNotMatch(item.title + ' ' + item.description, statistic, item.id);
  }
  if (highlights.file) assert.ok(highlights.alt.trim() && photoExists(highlights.file));
  for (const entry of [...facilities, ...attractions]) assert.doesNotMatch(entry.description, statistic, entry.id);
});

test('decorative design photos exist and have alt text', () => {
  for (const photo of [...heroFrames, ...Object.values(introPhotos)]) {
    assert.ok(photo.alt.trim(), photo.file);
    assert.ok(photoExists(photo.file), photo.file);
  }
});

test('demo contact settings never point at a real phone or WhatsApp number', () => {
  assert.equal(gym.demo, true);
  assert.equal(gym.contacts.whatsapp, '');
  assert.equal(gym.contacts.phone, '');
  if (gym.contacts.directions) assert.match(gym.contacts.directions, /^https:\/\//);
  for (const key of ['blue', 'purple', 'red', 'carbon', 'white', 'muted', 'ink-muted', 'line', 'paper-line', 'green']) {
    assert.match(theme[key], /^#[0-9a-f]{6}$/i, key);
  }
  assert.deepEqual([theme.blue, theme.red, theme.purple, theme.carbon].map((value) => value.toUpperCase()), ['#345CFF', '#FF7138', '#7548D8', '#11152A']);
});
