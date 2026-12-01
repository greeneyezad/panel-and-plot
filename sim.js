// Horizon — the simulation engine.
// Deterministic Monte Carlo over a small, explainable factor model.
// No network, no dependencies: every run is a pure function of its inputs.

export const SCENARIOS = [
  {
    id: 'marriage',
    label: 'Marriage',
    blurb: 'Vows under pressure',
    verb: 'still married',
    base: 0.0026,
    honeymoon: 0.55,
    dipYear: 6.5,
    question: (a, b, years) => `Will ${a} & ${b} still be married in ${years} years?`,
    factors: [
      { key: 'trust', label: 'Trust', hint: 'Do they believe each other without needing proof?', weight: 1.1, start: 64 },
      { key: 'repair', label: 'Repair after fights', hint: 'How fast conflict turns back into conversation.', weight: 1.15, start: 58 },
      { key: 'direction', label: 'Shared direction', hint: 'The same picture of the next five years.', weight: 0.85, start: 60 },
      { key: 'affection', label: 'Warmth & affection', hint: 'Small daily gestures, not grand ones.', weight: 0.8, start: 62 },
      { key: 'support', label: 'People in their corner', hint: 'Friends and family who want it to work.', weight: 0.6, start: 55 },
      { key: 'money', label: 'Money strain', hint: 'Debt, unequal earnings, tight months.', weight: -0.9, start: 45 },
      { key: 'load', label: 'Life load', hint: 'Work hours, caregiving, health, sleep.', weight: -0.85, start: 55 },
      { key: 'time', label: 'Time together', hint: 'Hours actually spent in the same room, awake.', weight: 0.7, start: 52 },
    ],
  },
  {
    id: 'dating',
    label: 'Dating',
    blurb: 'Early, undecided years',
    verb: 'still together',
    base: 0.0058,
    honeymoon: 0.72,
    dipYear: 0,
    question: (a, b, years) => `Will ${a} & ${b} still be together in ${years} years?`,
    factors: [
      { key: 'trust', label: 'Trust', hint: 'Do they believe each other without needing proof?', weight: 1.05, start: 62 },
      { key: 'repair', label: 'Repair after fights', hint: 'How fast conflict turns back into conversation.', weight: 1.0, start: 55 },
      { key: 'affection', label: 'Warmth & affection', hint: 'Small daily gestures, not grand ones.', weight: 0.95, start: 66 },
      { key: 'fun', label: 'Shared fun', hint: 'Do they still laugh at the same things?', weight: 0.75, start: 64 },
      { key: 'direction', label: 'Shared direction', hint: 'The same picture of the next few years.', weight: 0.7, start: 48 },
      { key: 'distance', label: 'Distance & logistics', hint: 'Miles, schedules, and who travels.', weight: -0.8, start: 40 },
      { key: 'load', label: 'Life load', hint: 'Work hours, caregiving, health, sleep.', weight: -0.7, start: 52 },
      { key: 'money', label: 'Money strain', hint: 'Debt, unequal earnings, tight months.', weight: -0.55, start: 45 },
    ],
  },
  {
    id: 'friendship',
    label: 'Friendship',
    blurb: 'The slow drift apart',
    verb: 'still close',
    base: 0.0034,
    honeymoon: 1,
    dipYear: 0,
    question: (a, b, years) => `Will ${a} & ${b} still be close friends in ${years} years?`,
    factors: [
      { key: 'contact', label: 'Staying in touch', hint: 'Who texts first, and how often.', weight: 1.1, start: 55 },
      { key: 'history', label: 'Shared history', hint: "How much they've already been through.", weight: 0.75, start: 70 },
      { key: 'reliability', label: 'Showing up', hint: 'Reliable when it actually matters.', weight: 0.9, start: 62 },
      { key: 'repair', label: 'Clearing the air', hint: 'What happens after a real fight.', weight: 0.85, start: 52 },
      { key: 'reciprocity', label: 'Effort both ways', hint: 'Or one person doing all the reaching.', weight: 0.7, start: 58 },
      { key: 'stage', label: 'Life-stage alignment', hint: 'Same season of life, or not.', weight: 0.65, start: 50 },
      { key: 'distance', label: 'Distance & logistics', hint: 'Miles, time zones, schedules.', weight: -0.7, start: 42 },
      { key: 'friction', label: 'Unspoken friction', hint: 'The thing neither of them will bring up.', weight: -0.8, start: 45 },
    ],
  },
  {
    id: 'family',
    label: 'Family',
    blurb: 'Blood, history, boundaries',
    verb: 'still close',
    base: 0.0028,
    honeymoon: 1,
    dipYear: 0,
    question: (a, b, years) => `Will ${a} & ${b} still be close in ${years} years?`,
    factors: [
      { key: 'closeness', label: 'Closeness', hint: 'How much they actually talk.', weight: 1.05, start: 58 },
      { key: 'respect', label: 'Respect', hint: 'Do they take each other seriously?', weight: 0.95, start: 62 },
      { key: 'history', label: 'Shared history', hint: "How much they've already been through.", weight: 0.7, start: 70 },
      { key: 'boundaries', label: 'Clean boundaries', hint: 'Can they say no without a war?', weight: 0.8, start: 52 },
      { key: 'support', label: 'Peacemakers', hint: 'Siblings, in-laws, people in the middle.', weight: 0.6, start: 55 },
      { key: 'care', label: 'Care burden', hint: 'Who looks after whom, and at what cost.', weight: -0.75, start: 45 },
      { key: 'grievance', label: 'Old grievance', hint: 'The thing nobody has said out loud.', weight: -0.95, start: 50 },
      { key: 'distance', label: 'Distance', hint: 'Miles, or just years of not calling.', weight: -0.65, start: 40 },
    ],
  },
  {
    id: 'business',
    label: 'Partnership',
    blurb: 'Two founders, one runway',
    verb: 'still building it together',
    base: 0.011,
    honeymoon: 0.85,
    dipYear: 3.5,
    question: (a, b, years) => `Will ${a} & ${b} still be building this together in ${years} years?`,
    factors: [
      { key: 'demand', label: 'Market demand', hint: 'Do enough people want this enough to pay?', weight: 1.15, start: 58 },
      { key: 'team', label: 'Founder alignment', hint: 'Same exit, same appetite for risk.', weight: 1.1, start: 60 },
      { key: 'execution', label: 'Execution', hint: 'Can they ship what they promise?', weight: 0.95, start: 62 },
      { key: 'focus', label: 'Product focus', hint: 'How many things at once?', weight: 0.7, start: 50 },
      { key: 'network', label: 'Network', hint: 'Warm doors when they need one.', weight: 0.55, start: 52 },
      { key: 'cash', label: 'Cash pressure', hint: 'Runway, burn, the next payroll.', weight: -0.95, start: 55 },
      { key: 'competition', label: 'Competitive heat', hint: 'How crowded the field is.', weight: -0.7, start: 50 },
      { key: 'pressure', label: 'Personal strain', hint: 'Sleeplessness, relationships, health.', weight: -0.7, start: 50 },
    ],
  },
];

export function getScenario(id) {
  return SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
}

/* ---------- deterministic randomness ---------- */

export function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussFactory(rng) {
  let spare = null;
  return function gauss() {
    if (spare !== null) {
      const s = spare;
      spare = null;
      return s;
    }
    let u = 0;
    let v = 0;
    while (u === 0) u = rng();
    v = rng();
    const mag = Math.sqrt(-2 * Math.log(u));
    spare = mag * Math.sin(2 * Math.PI * v);
    return mag * Math.cos(2 * Math.PI * v);
  };
}

const clamp = (n, lo, hi) => (n < lo ? lo : n > hi ? hi : n);

/* ---------- the model ---------- */

function timeMultiplier(year, scenario) {
  let m = 1;
  const honeymoon = scenario.honeymoon ?? 1;
  if (honeymoon !== 1) {
    if (year < 1) m *= honeymoon;
    else if (year < 2) m *= honeymoon + (1 - honeymoon) * (year - 1);
  }
  if (scenario.dipYear) m *= 1 + 0.45 * Math.exp(-Math.pow(year - scenario.dipYear, 2) / 3.5);
  if (year > 15) m *= 1 + Math.min(0.35, (year - 15) * 0.03);
  return m;
}

function pressureZ(values, factors) {
  let z = 0;
  for (let i = 0; i < factors.length; i++) {
    z += factors[i].weight * ((values[i] - 50) / 50);
  }
  return z;
}

/**
 * Run `trials` independent futures.
 * Each trial starts from the given dials, lets them drift year by year, and
 * rolls a monthly hazard of the situation ending.
 */
export function simulate({ scenario, values, years, trials = 6000, seed = 1 }) {
  const factors = scenario.factors;
  const M = Math.max(1, Math.round(years * 12));
  const deaths = new Float64Array(M + 1);
  const rng = mulberry32(seed >>> 0);
  const gauss = gaussFactory(rng);
  const v = new Float64Array(factors.length);
  let ended = 0;

  for (let t = 0; t < trials; t++) {
    for (let i = 0; i < factors.length; i++) v[i] = values[i];
    let alive = true;
    for (let y = 0; y < years && alive; y++) {
      if (y > 0) {
        for (let i = 0; i < factors.length; i++) {
          const next = v[i] + 0.22 * (values[i] - v[i]) + 7.5 * gauss();
          v[i] = clamp(next, 0, 100);
        }
      }
      const z = pressureZ(v, factors);
      for (let m = 0; m < 12; m++) {
        const month = y * 12 + m + 1;
        if (month > M) break;
        const h = Math.min(0.9, scenario.base * Math.exp(-0.45 * z) * timeMultiplier(y + m / 12, scenario));
        if (rng() < h) {
          deaths[month]++;
          ended++;
          alive = false;
          break;
        }
      }
    }
  }

  const survival = new Float64Array(M + 1);
  survival[0] = 1;
  let cumulative = 0;
  for (let m = 1; m <= M; m++) {
    cumulative += deaths[m];
    survival[m] = (trials - cumulative) / trials;
  }

  const endByYear = new Array(years + 1).fill(0);
  for (let m = 1; m <= M; m++) {
    endByYear[Math.min(years, Math.ceil(m / 12))] += deaths[m];
  }

  // median month at which the ending futures end
  let medianEndYear = null;
  if (ended > 0) {
    const half = ended / 2;
    let seen = 0;
    for (let m = 1; m <= M; m++) {
      seen += deaths[m];
      if (seen >= half) {
        medianEndYear = Math.round((m / 12) * 10) / 10;
        break;
      }
    }
  }

  let modeYear = null;
  let modeCount = 0;
  for (let y = 1; y <= years; y++) {
    if (endByYear[y] > modeCount) {
      modeCount = endByYear[y];
      modeYear = y;
    }
  }

  // the year where the surviving population shrinks fastest, relative to its size
  let riskYear = 1;
  let riskDrop = -1;
  for (let y = 1; y <= years; y++) {
    const before = survival[Math.max(0, (y - 1) * 12)];
    const after = survival[Math.min(M, y * 12)];
    const drop = before > 0 ? (before - after) / before : 0;
    if (drop > riskDrop) {
      riskDrop = drop;
      riskYear = y;
    }
  }

  const contributions = factors.map((f, i) => {
    const effect = f.weight * ((values[i] - 50) / 50);
    return {
      key: f.key,
      label: f.label,
      value: values[i],
      weight: f.weight,
      effect,
      risk: (Math.exp(-0.45 * effect) - 1) * 100,
    };
  });

  return {
    scenarioId: scenario.id,
    trials,
    years,
    months: M,
    survival,
    prob: survival[M],
    ended,
    endByYear,
    medianEndYear,
    modeYear,
    riskYear,
    riskDrop,
    contributions,
    seed,
  };
}

/**
 * What if one dial moved to its best (or worst) setting, everything else held?
 * Common random numbers, so the comparison is fair.
 */
export function computeLevers({ scenario, values, years, seed, trials = 900 }) {
  const leverSeed = (seed ^ 0x5bf03635) >>> 0;
  const base = simulate({ scenario, values, years, trials, seed: leverSeed }).prob;
  const improvements = [];
  let vulnerability = null;

  scenario.factors.forEach((f, i) => {
    const goodHigh = f.weight > 0;
    const best = goodHigh ? 92 : 8;
    const worst = goodHigh ? 8 : 92;

    const upValues = values.slice();
    upValues[i] = best;
    const upProb = simulate({ scenario, values: upValues, years, trials, seed: leverSeed }).prob;

    const downValues = values.slice();
    downValues[i] = worst;
    const downProb = simulate({ scenario, values: downValues, years, trials, seed: leverSeed }).prob;

    const gain = upProb - base;
    const loss = base - downProb;

    if (gain > 0.012) {
      improvements.push({
        key: f.key,
        label: f.label,
        current: values[i],
        target: best,
        prob: upProb,
        delta: gain,
      });
    }
    if (!vulnerability || loss > vulnerability.delta) {
      vulnerability = { key: f.key, label: f.label, current: values[i], target: worst, prob: downProb, delta: loss };
    }
  });

  improvements.sort((a, b) => b.delta - a.delta);
  return { base, improvements: improvements.slice(0, 3), vulnerability };
}

/* ---------- narrative ---------- */

const NARRATIVE = {
  trust: {
    up: { h: 'The phone checks stop', d: '{a} and {b} stop auditing each other and start believing the boring version.' },
    down: { h: 'A question that never gets asked twice', d: 'Something small goes unexplained, and {b} learns to read silence instead of asking.' },
  },
  repair: {
    up: { h: 'Fights get shorter', d: 'They still argue, but the gap between the fight and the first joke keeps shrinking.' },
    down: { h: 'The fight outlives the reason', d: 'Disagreements stop resolving and start accumulating, one unspoken entry at a time.' },
  },
  direction: {
    up: { h: 'The same map', d: 'They start describing the next five years with the same nouns in the same order.' },
    down: { h: 'Two futures, one address', d: '{a} plans a move; {b} plans a house. Neither notices until the paperwork.' },
  },
  affection: {
    up: { h: 'Small gestures, daily', d: 'Coffee made without asking, a hand on a back in the kitchen. It compounds quietly.' },
    down: { h: 'Roommates with a shared lease', d: 'Kindness becomes scheduling, and the warmth drains out of ordinary days first.' },
  },
  support: {
    up: { h: 'People in their corner', d: 'Friends who call {a} out and family who show up without being asked.' },
    down: { h: 'Advice from the sidelines', d: 'The people around them start keeping score, and both of them hear it.' },
  },
  money: {
    up: { h: 'The money question goes quiet', d: 'The tight months ease, and arguments stop circling the same envelope.' },
    down: { h: 'Money becomes the third person', d: 'Every conversation routes back to the balance, and {b} starts hiding receipts.' },
  },
  load: {
    up: { h: 'Room to breathe', d: 'The load eases enough that they remember what they liked about each other.' },
    down: { h: 'The year that eats everything', d: 'Work and caregiving swallow the calendar. What is left is logistics.' },
  },
  time: {
    up: { h: 'Awake in the same room', d: 'They protect one evening a week and actually keep it.' },
    down: { h: 'Parallel schedules', d: 'Two calendars, one bed. They start catching up by text.' },
  },
  fun: {
    up: { h: 'Still funny to each other', d: 'The private jokes survive, which turns out to be most of the work.' },
    down: { h: 'Polite and pleasant', d: 'The laughter goes first, and neither of them can say exactly when.' },
  },
  distance: {
    up: { h: 'The miles get smaller', d: 'One of them moves, or the travel gets easier, and logistics stop winning.' },
    down: { h: 'A third party called time zones', d: 'Calls get rescheduled twice, then once, then not at all.' },
  },
  contact: {
    up: { h: 'Someone always texts first', d: 'The habit holds: a voice note, a bad photo, a running joke.' },
    down: { h: 'The group chat goes quiet', d: 'Weeks pass. Then a birthday message that takes four drafts.' },
  },
  history: {
    up: { h: 'The archive holds', d: 'They can reference twenty years in one sentence and both laugh.' },
    down: { h: 'Nothing new to add to the archive', d: 'The old stories get told less, and no new ones replace them.' },
  },
  reliability: {
    up: { h: 'Shows up without being asked', d: 'When it matters, {a} is already in the car.' },
    down: { h: 'A pattern of small absences', d: 'Three cancellations in a row teach {b} to stop counting on it.' },
  },
  reciprocity: {
    up: { h: 'The effort evens out', d: 'The one who always drives starts getting driven.' },
    down: { h: 'One side keeps the ledger', d: '{a} starts noticing exactly how often they are the one reaching out.' },
  },
  stage: {
    up: { h: 'Same season, same speed', d: 'Kids, moves and career ladders line up closely enough to compare notes.' },
    down: { h: 'Different speeds', d: 'One is buying a house; the other is still deciding which city to live in.' },
  },
  friction: {
    up: { h: 'The thing finally gets said', d: 'The unspoken irritation comes out badly, then honestly, and survives it.' },
    down: { h: 'Everything unsaid, politely', d: 'They stay pleasant and slowly stop telling each other anything real.' },
  },
  closeness: {
    up: { h: 'Regular, unhurried calls', d: 'Sunday calls become a fixture nobody has to schedule.' },
    down: { h: 'Warmth by text', d: 'Birthdays are remembered. Nothing else is.' },
  },
  respect: {
    up: { h: 'Taken seriously', d: "{b}'s opinion starts changing {a}'s mind, not just their mood." },
    down: { h: 'Dismissed in public', d: 'A joke at the dinner table lands wrong and nobody corrects it.' },
  },
  boundaries: {
    up: { h: 'A clean no', d: 'They learn to refuse without it becoming a betrayal.' },
    down: { h: 'Every request is a test', d: 'Saying no costs a week of silence, so nobody says it.' },
  },
  care: {
    up: { h: 'The load is shared', d: 'Appointments, money and bad news get divided instead of absorbed.' },
    down: { h: 'The care load lands', d: 'Someone gets sick, and the practical weight falls on one person.' },
  },
  grievance: {
    up: { h: 'The thing gets named', d: 'The grievance is said out loud, badly, and then survived.' },
    down: { h: 'The old wound reopens', d: 'Something from years ago gets cited in an argument, and the room changes temperature.' },
  },
  demand: {
    up: { h: 'Customers keep arriving', d: 'The product stops needing to be explained.' },
    down: { h: 'A market that shrugs', d: 'The pitch gets tighter and the pipeline gets thinner anyway.' },
  },
  team: {
    up: { h: 'Same exit in mind', d: 'The founders want the same ending badly enough to survive the middle.' },
    down: { h: 'Two different companies', d: 'One wants to sell next year, the other wants a decade. Both keep hiring.' },
  },
  execution: {
    up: { h: 'Promises become releases', d: 'What they say ships on Friday actually ships on Friday.' },
    down: { h: 'A backlog of good intentions', d: 'The roadmap becomes a museum of things that almost launched.' },
  },
  focus: {
    up: { h: 'One thing, done well', d: 'They kill the side projects and the product gets sharper.' },
    down: { h: 'Four half-products', d: 'Every new idea gets built to sixty percent and then competes with the others.' },
  },
  network: {
    up: { h: 'A warm door opens', d: 'An intro turns into the customer or the hire they could not otherwise get.' },
    down: { h: 'Cold outreach only', d: 'Every conversation starts from zero, and the founders do it themselves.' },
  },
  cash: {
    up: { h: 'Payroll month gets quiet', d: 'The balance stops being a monthly cliff and becomes a number they can plan around.' },
    down: { h: 'The payroll month', d: 'Every decision starts with the balance sheet, and the good ideas get deferred.' },
  },
  competition: {
    up: { h: 'Room to move', d: 'They get a year without a serious rival and spend it well.' },
    down: { h: 'A crowded field', d: 'A funded competitor starts pricing below them and the sales cycle lengthens.' },
  },
  pressure: {
    up: { h: 'A sustainable pace', d: 'They build at a speed that does not require recovery.' },
    down: { h: 'Sleepless and short', d: 'A health scare, a family emergency, or just eleven months of bad sleep starts costing decisions.' },
  },
};

const LIFE_EVENTS = [
  { title: 'A move', body: 'One of them changes city for work and every routine resets at once.' },
  { title: 'A job change', body: 'A steady income disappears and a better one takes six months to arrive.' },
  { title: 'A health scare', body: 'Something frightening turns up on a scan and the year reorganises around it.' },
  { title: 'A windfall', body: 'Money that was not expected lands, and nobody agrees on what it is for.' },
  { title: 'A loss in the family', body: 'A death pulls everyone closer for a while, then leaves a shape nobody knows how to fill.' },
  { title: 'A long stretch apart', body: 'Circumstances keep them in different places for most of a year.' },
];

function fill(text, names) {
  return text.replace(/\{a\}/g, names[0]).replace(/\{b\}/g, names[1]);
}

/**
 * Build the simulated timeline: a handful of beats drawn from the dials that
 * push hardest in each direction, plus a neutral turn in the road.
 */
export function buildTimeline({ scenario, names, values, years, result, seed, endLabel }) {
  const rng = mulberry32((seed ^ 0x9e3779b9) >>> 0);
  const ranked = scenario.factors.map((f, i) => ({
    f,
    value: values[i],
    effect: f.weight * ((values[i] - 50) / 50),
  }));
  const good = ranked.filter((r) => r.effect > 0.08).sort((x, y) => y.effect - x.effect);
  const bad = ranked.filter((r) => r.effect < -0.08).sort((x, y) => x.effect - y.effect);
  const beats = [];

  const pushFactor = (year, entry, phase) => {
    const dir = entry.effect >= 0 ? 'up' : 'down';
    const text = NARRATIVE[entry.f.key] && NARRATIVE[entry.f.key][dir];
    if (!text) return;
    beats.push({ year, phase, title: fill(text.h, names), body: fill(text.d, names) });
  };

  const marks = years <= 2 ? [1] : [1, Math.round(years * 0.34), Math.round(years * 0.66)];
  const unique = [...new Set(marks)].filter((y) => y >= 1 && y < years).sort((a, b) => a - b);

  // strongest helper, strongest drag, then the runners-up — never the same dial twice
  const order = [];
  for (let i = 0; i < Math.max(good.length, bad.length); i++) {
    if (good[i]) order.push(good[i]);
    if (bad[i]) order.push(bad[i]);
  }
  const seen = new Set();
  const sequence = order.filter((entry) => {
    if (seen.has(entry.f.key)) return false;
    seen.add(entry.f.key);
    return true;
  });

  unique.forEach((year, i) => {
    const entry = sequence[i];
    if (!entry) return;
    pushFactor(year, entry, i === 0 ? 'Early days' : 'The middle stretch');
  });

  if (years >= 4) {
    const event = LIFE_EVENTS[Math.floor(rng() * LIFE_EVENTS.length)];
    const net = ranked.reduce((sum, r) => sum + r.effect, 0);
    const tail = net >= 0
      ? 'They absorb it, mostly, because the ordinary week between them is still working.'
      : 'It lands on a foundation that was already carrying more than it should.';
    beats.push({ year: Math.round(years * 0.5), phase: 'A turn in the road', title: event.title, body: `${event.body} ${tail}` });
  }

  const pct = Math.round(result.prob * 100);
  const survivors = Math.round(result.prob * result.trials).toLocaleString('en-US');
  beats.push({
    year: years,
    phase: 'The horizon',
    title: `${pct}% ${scenario.verb}`,
    body: `Across ${result.trials.toLocaleString('en-US')} simulated futures, ${survivors} reached ${endLabel} with ${names[0]} and ${names[1]} ${scenario.verb}. The roughest stretch was year ${result.riskYear}.`,
  });

  beats.sort((a, b) => a.year - b.year);
  return beats;
}

/* ---------- verdict copy ---------- */

export function verdictFor(p) {
  if (p >= 0.85) return { label: 'Near certain', tone: 'good', line: 'With these dials, almost every simulated future keeps them together.' };
  if (p >= 0.7) return { label: 'Likely', tone: 'good', line: 'Most futures hold. The risk is real, but it is not the base case.' };
  if (p >= 0.56) return { label: 'Leaning yes', tone: 'warm', line: 'A little more likely than not — close enough that small changes matter.' };
  if (p >= 0.44) return { label: 'Coin flip', tone: 'warm', line: 'Genuinely undecided. One dial moved either way flips the answer.' };
  if (p >= 0.3) return { label: 'Leaning no', tone: 'bad', line: 'Most simulated futures end before the horizon, though not by a landslide.' };
  if (p >= 0.15) return { label: 'Unlikely', tone: 'bad', line: 'The model mostly expects this to end well before the horizon.' };
  return { label: 'Very unlikely', tone: 'bad', line: 'Almost every simulated future ends this way. Only a narrow path holds.' };
}
