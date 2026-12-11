// Lineup efficiency — 2015–2026. GENERATED, do not hand-edit.
//
// Rebuilt by `npm run lineups`; every line comes from MFL. What a manager
// started each week, against the best lineup his roster could legally have
// fielded that week under the league's own starting rules.
//
// The optimum is computed by src/lineups.mjs, NOT read from MFL's opt_pts —
// MFL's optimizer does not know the 8-offense cap or the 3-IDP minimum and
// gets the answer wrong in roughly half of all weeks.
//
// The full season-by-season tables live in data/lineups/<year>.json. Only the
// leaderboards and records the site shows are shipped to the browser.
const LINEUPS = {
  span: '2015–2026',
  seasons: 12,
  weeks: 1636,
  perfect: 61,

  // `isNew` marks a manager still in his first league season: ranked on every
  // board, but not yet holding a career record.
  careerMinSeasons: 2,

  // Regular season.
  careers: [
    { gm: 'Laura', scored: 3914.89, optimal: 4284.07, left: 369.18, efficiency: 0.9138, weeks: 27, seasons: 2 },
    { gm: 'Ryaan', scored: 3574.28, optimal: 4069.01, left: 494.73, efficiency: 0.8784, weeks: 27, seasons: 2 },
    { gm: 'Samson', scored: 24487.54, optimal: 27937.00, left: 3449.46, efficiency: 0.8765, weeks: 161, seasons: 12 },
    { gm: 'Raj', scored: 18589.47, optimal: 21212.42, left: 2622.95, efficiency: 0.8763, weeks: 134, seasons: 10 },
    { gm: 'Imran', scored: 22381.22, optimal: 25556.78, left: 3175.56, efficiency: 0.8757, weeks: 161, seasons: 12 },
    { gm: 'Hoss', scored: 22827.12, optimal: 26160.01, left: 3332.89, efficiency: 0.8726, weeks: 161, seasons: 12 },
    { gm: 'Andres', scored: 21977.00, optimal: 25443.83, left: 3466.83, efficiency: 0.8637, weeks: 160, seasons: 12 },
    { gm: 'Shak', scored: 23315.05, optimal: 27065.92, left: 3750.87, efficiency: 0.8614, weeks: 161, seasons: 12 },
    { gm: 'Asher', scored: 23748.39, optimal: 27599.97, left: 3851.58, efficiency: 0.8604, weeks: 161, seasons: 12 },
    { gm: 'Dante', scored: 23015.24, optimal: 26768.61, left: 3753.37, efficiency: 0.8598, weeks: 161, seasons: 12 },
    { gm: 'Anand', scored: 22880.52, optimal: 26961.38, left: 4080.86, efficiency: 0.8486, weeks: 161, seasons: 12 },
    { gm: 'Vip', scored: 22035.07, optimal: 26058.77, left: 4023.70, efficiency: 0.8456, weeks: 161, seasons: 12 },
  ],

  // Playoffs, counting only the weeks a manager was still alive to play.
  playoffCareers: [
    { gm: 'Hoss', scored: 1460.21, optimal: 1623.04, left: 162.83, efficiency: 0.8997, weeks: 10, seasons: 6 },
    { gm: 'Anand', scored: 1818.52, optimal: 2071.78, left: 253.26, efficiency: 0.8778, weeks: 12, seasons: 6 },
    { gm: 'Shak', scored: 1859.13, optimal: 2127.49, left: 268.36, efficiency: 0.8739, weeks: 12, seasons: 6 },
    { gm: 'Imran', scored: 2415.85, optimal: 2768.66, left: 352.81, efficiency: 0.8726, weeks: 16, seasons: 7 },
    { gm: 'Asher', scored: 1765.20, optimal: 2040.46, left: 275.26, efficiency: 0.8651, weeks: 13, seasons: 9 },
    { gm: 'Laura', scored: 460.70, optimal: 532.97, left: 72.27, efficiency: 0.8644, weeks: 3, seasons: 1 },
    { gm: 'Samson', scored: 2576.46, optimal: 2986.21, left: 409.75, efficiency: 0.8628, weeks: 17, seasons: 11 },
    { gm: 'Andres', scored: 1034.80, optimal: 1215.32, left: 180.52, efficiency: 0.8515, weeks: 7, seasons: 4 },
    { gm: 'Dante', scored: 1925.63, optimal: 2272.48, left: 346.85, efficiency: 0.8474, weeks: 13, seasons: 6 },
    { gm: 'Raj', scored: 1038.96, optimal: 1270.67, left: 231.71, efficiency: 0.8176, weeks: 8, seasons: 5 },
    { gm: 'Vip', scored: 1350.63, optimal: 1675.10, left: 324.47, efficiency: 0.8063, weeks: 10, seasons: 5 },
  ],

  records: {
    bestSeason: { gm: 'Samson', year: 2025, efficiency: 0.9527, weeks: 14 },
    bestCareer: { gm: 'Laura', efficiency: 0.9138, weeks: 27, seasons: 2 },
    bestPlayoff: { gm: 'Hoss', efficiency: 0.8997, weeks: 10, seasons: 6 },
    worstWeek: { gm: 'Raj', year: 2017, week: 7, scored: 67.92, optimal: 189.62, left: 121.70 },
    worstSit: { gm: 'Imran', year: 2018, week: 4, player: 'Mitchell Trubisky', score: 63.23 },
    bestWeek: { gm: 'Samson', year: 2020, week: 7, scored: 222.05, optimal: 222.05, efficiency: 1.0000 },
    topBid: { gm: 'Asher', year: 2025, player: 'Brenton Strange', amount: 60.00 },
  },
};
