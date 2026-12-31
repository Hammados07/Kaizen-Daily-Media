// What to do with Instagram posts that were missed while the sign-in was broken.
// Lab Reels stay good for weeks, so they move to a free 20:00 IST slot, one a day, oldest first.
// Picture of the day posts are about one day, so they are dropped (marked "skipped") instead of posted late.
// Pure function, checked by scripts/ig-catchup.test.mjs. Call it only after Instagram has accepted the token.
const LATE = 36 * 3600e3, DAY = 864e5, IST = 5.5 * 3600e3;
const day = (t) => new Date(t + IST).toISOString().slice(0, 10);

export function catchUp(items, now) {
  const slot = (d) => `${d}T20:00:00+05:30`;
  const taken = new Set(items.filter((i) => i.q.moved && !i.q.publishedId && Date.parse(i.q.when) > now - LATE).map((i) => i.q.when));
  const changed = [];
  const late = items.filter((i) => !i.q.publishedId && !i.q.skipped && Date.parse(i.q.when) < now - LATE).sort((a, b) => Date.parse(a.q.when) - Date.parse(b.q.when));
  let t = now;
  for (const i of late) {
    if (/apod/i.test(i.f)) { i.q.skipped = 'missed its day'; changed.push(i); continue; }
    while (Date.parse(slot(day(t))) <= now + 6e5 || taken.has(slot(day(t)))) t += DAY;
    i.q.moved = i.q.moved || i.q.when; i.q.when = slot(day(t)); taken.add(i.q.when); changed.push(i);
  }
  return changed;
}
