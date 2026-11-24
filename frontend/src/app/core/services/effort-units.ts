// The learning units after which the mental-effort pop-up asks (design_notes.md, section 2). The key is the unit id
// stored in effort_ratings, the route's name (so ratings join page_visits): choose once, never change.
// Module-specific; effort-rating.ts and the dialog are the same in both modules.
export const EFFORT_UNITS: Record<string, string> = {
    'p1-setup': 'Einstieg: Versuchsaufbau',
    'p3-pendulum': 'Grundlagen der Rotation',          // the chapter's last route: rates p2 and p3 together
    'p4-gyroscope': 'Der Kreisel',
    'p5-precession': 'Präzession',
    'p6-nutation': 'Nutation',
    'p7-measurement': 'Messstrategie',                 // with the free simulation (4/4)
    'p8-deepening': 'Vertiefung',
};
