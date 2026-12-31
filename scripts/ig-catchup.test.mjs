import test from 'node:test';
import assert from 'node:assert/strict';
import { catchUp } from './ig-catchup.mjs';
const now = Date.parse('2027-01-02T10:00:00+05:30');
const mk = () => [
  { f: '2026-12-28-b.json', q: { when: '2026-12-28T08:30:00+05:30' } },
  { f: '2026-12-27-a.json', q: { when: '2026-12-27T08:30:00+05:30' } },
  { f: '2026-12-27-apod.json', q: { when: '2026-12-27T14:00:00+05:30' } },
  { f: '2027-01-02-c.json', q: { when: '2027-01-02T08:30:00+05:30' } },
  { f: '2027-01-09-d.json', q: { when: '2027-01-09T08:30:00+05:30' } }];
test('missed Reels move to 20:00, one a day, oldest first; pictures of the day are dropped', () => {
  const items = mk(); const c = catchUp(items, now);
  assert.equal(c.length, 3);
  assert.equal(items[1].q.when, '2027-01-02T20:00:00+05:30');
  assert.equal(items[0].q.when, '2027-01-03T20:00:00+05:30');
  assert.ok(items[2].q.skipped);
  assert.equal(items[3].q.when, '2027-01-02T08:30:00+05:30');
  assert.equal(items[4].q.moved, undefined);
  assert.equal(catchUp(items, now).length, 0, 'a second run changes nothing');
});
test('after 20:00 the first free slot is tomorrow', () => {
  const items = mk(); catchUp(items, Date.parse('2027-01-02T21:00:00+05:30'));
  assert.equal(items[1].q.when, '2027-01-03T20:00:00+05:30');
});
