// Short, fictional entries for the isolated page-type previews.
export const pages: Record<string, { title: string; subtitle: string; rows: [string, string][] }> = {
  writing: {
    title: 'Writing',
    subtitle: 'Dispatches from the North Line.',
    rows: [
      ['Essay · 2026', 'A platform without clocks'],
      ['Story · 2025', 'The missing carriage'],
      ['Essay · 2025', 'The return ticket'],
    ],
  },
  project: {
    title: 'North Line',
    subtitle: 'A departure board for intermittent connections.',
    rows: [
      ['Problem', 'A stale count looks like a promise.'],
      ['Approach', 'Expire the number at two minutes.'],
      ['Result', 'A visible timestamp during outages.'],
      ['Replay metrics', '3 reports · 7 samples · 2 seats maximum drift before expiry'],
    ],
  },
  now: {
    title: 'Now',
    subtitle: 'December 2026 · a fictional desk diary.',
    rows: [
      ['Building', 'A quieter departure board.'],
      ['Learning', 'How sign painters space numbers.'],
    ],
  },
  uses: {
    title: 'Uses',
    subtitle: 'Tools in the station office.',
    rows: [
      ['Desk', 'Refurbished ThinkPad, brass lamp, tea glass.'],
      ['Software', 'Astro for the journal. SQLite for the ledger.'],
    ],
  },
  bookshelf: {
    title: 'Bookshelf',
    subtitle: 'A lending shelf above the ticket window.',
    rows: [
      ['Reading', 'The Timetable of Dust — N. Wire'],
      ['Finished', 'Nine Bridges — L. North'],
    ],
  },
  changelog: {
    title: 'Changelog',
    subtitle: 'North Line release notes.',
    rows: [
      ['1.1 · December', 'Added the last confirmed time.'],
      ['1.0 · October', 'Shipped the counter.'],
    ],
  },
  colophon: {
    title: 'Colophon',
    subtitle: 'How these pages are made.',
    rows: [
      ['Type', 'Palatino Linotype and Courier New.'],
      ['Press', 'Astro, MDX and a few local illustrations.'],
    ],
  },
  talks: {
    title: 'Talks',
    subtitle: 'Notes for the railway club.',
    rows: [
      ['December · 12 min', 'The age of a number'],
      ['June · 25 min', 'Designing a sign for the back of the queue'],
    ],
  },
  review: {
    title: 'Nine Bridges',
    subtitle: '★★★★☆ · 4 out of 5',
    rows: [
      ['Review', 'The middle bridge gets sixty pages. I would happily have given it another ten.'],
      ['Edition', 'North Press · cloth · 2025'],
    ],
  },
  gallery: { title: 'Gallery', subtitle: 'Three studies of platform two.', rows: [] },
  cv: {
    title: 'Mina North',
    subtitle: 'Fictional systems engineer · North Station',
    rows: [
      ['2024–26', 'Relay lead · Designed offline displays for six platforms.'],
      ['2022–24', 'Apprentice · Repaired clocks and ticket printers.'],
      ['Skills', 'TypeScript, SQL, field interviews.'],
    ],
  },
}
