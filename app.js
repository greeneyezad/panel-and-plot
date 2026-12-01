import {
  SCENARIOS,
  getScenario,
  simulate,
  computeLevers,
  buildTimeline,
  verdictFor,
  hashSeed,
} from './sim.js';

const TRIALS = 6000;
const STORE_KEY = 'horizon.runs.v1';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TONE = { good: 'var(--mint)', warm: 'var(--amber)', bad: 'var(--coral)' };

const $ = (id) => document.getElementById(id);
const els = {
  setup: $('screen-setup'),
  result: $('screen-result'),
  builder: $('builder'),
  typeGrid: $('type-grid'),
  title: $('title'),
  nameA: $('name-a'),
  nameB: $('name-b'),
  startDate: $('start-date'),
  years: $('years'),
  yearsOut: $('years-out'),
  endHint: $('end-date-hint'),
  presets: $('presets'),
  factorGrid: $('factor-grid'),
  runNote: $('run-note'),
  run: $('run'),
  library: $('library'),
  libraryList: $('library-list'),
  resultEyebrow: $('result-eyebrow'),
  resultTitle: $('result-title'),
  resultMeta: $('result-meta'),
  back: $('back'),
  copyLink: $('copy-link'),
  saveRun: $('save-run'),
  verdict: $('verdict'),
  chartWrap: $('chart-wrap'),
  chartReadout: $('chart-readout'),
  splitCard: $('split-card'),
  leverCard: $('lever-card'),
  factorCard: $('factor-card'),
  timelineCard: $('timeline-card'),
  rerun: $('rerun'),
  newRun: $('new-run'),
  toast: $('toast'),
};

const state = {
  scenarioId: 'marriage',
  values: [],
  names: ['John', 'Jade'],
  startDate: '',
  years: 10,
  seed: randomSeed(),
  title: '',
  titleTouched: false,
  run: null,
};

/* ---------------- helpers ---------------- */

const clamp = (n, lo, hi) => (n < lo ? lo : n > hi ? hi : n);
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function randomSeed() {
  return (Math.random() * 0xffffffff) >>> 0;
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addYears(iso, years) {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const ny = y + years;
  const dim = new Date(ny, m, 0).getDate();
  return `${ny}-${String(m).padStart(2, '0')}-${String(Math.min(d, dim)).padStart(2, '0')}`;
}

function formatDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return '—';
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function shortDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

function encodePayload(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = '';
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodePayload(str) {
  try {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch (err) {
    return null;
  }
}

let toastTimer = 0;
function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('is-on');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => els.toast.classList.remove('is-on'), 2600);
}

/* ---------------- setup screen ---------------- */

function renderTypes() {
  els.typeGrid.innerHTML = SCENARIOS.map(
    (s) => `<button type="button" class="type" data-id="${s.id}" aria-pressed="${s.id === state.scenarioId}">
      <span class="type-label">${esc(s.label)}</span>
      <span class="type-blurb">${esc(s.blurb)}</span>
    </button>`
  ).join('');
}

function renderFactors() {
  const scenario = getScenario(state.scenarioId);
  els.factorGrid.innerHTML = scenario.factors
    .map(
      (f, i) => `<div class="factor ${f.weight < 0 ? 'is-risk' : ''}" data-index="${i}">
      <div class="factor-top">
        <label for="dial-${i}">${esc(f.label)}</label>
        <output for="dial-${i}">${Math.round(state.values[i])}</output>
      </div>
      <input id="dial-${i}" type="range" min="0" max="100" step="1" value="${Math.round(state.values[i])}"
        style="--pct:${Math.round(state.values[i])}%" aria-label="${esc(f.label)}">
      <p class="factor-hint">${esc(f.hint)}</p>
    </div>`
    )
    .join('');
}

function setScenario(id, { keepTitle = false } = {}) {
  const scenario = getScenario(id);
  state.scenarioId = scenario.id;
  state.values = scenario.factors.map((f) => f.start);
  if (!keepTitle) state.titleTouched = false;
  renderTypes();
  renderFactors();
  syncTitle();
  updateEndHint();
}

function syncTitle(force = false) {
  if (state.titleTouched && !force) return;
  const scenario = getScenario(state.scenarioId);
  state.title = scenario.question(state.names[0] || 'Person A', state.names[1] || 'Person B', state.years);
  els.title.value = state.title;
}

function updateEndHint() {
  els.yearsOut.textContent = `${state.years} year${state.years === 1 ? '' : 's'}`;
  els.years.style.setProperty('--pct', `${((state.years - 1) / 29) * 100}%`);
  els.endHint.textContent = `Outcome checked ${formatDate(addYears(state.startDate, state.years))} — ${state.years} year${state.years === 1 ? '' : 's'} after ${formatDate(state.startDate)}.`;
}

function syncForm() {
  els.nameA.value = state.names[0];
  els.nameB.value = state.names[1];
  els.startDate.value = state.startDate;
  els.years.value = state.years;
  renderTypes();
  renderFactors();
  syncTitle(true);
  updateEndHint();
}

function applyPreset(name) {
  const scenario = getScenario(state.scenarioId);
  const base = { strong: 78, mixed: 58, rocky: 36 }[name] ?? 58;
  state.values = scenario.factors.map((f, i) => {
    const jitter = ((i * 7) % 9) - 4;
    const helpful = base + jitter;
    return clamp(Math.round(f.weight > 0 ? helpful : 100 - helpful), 4, 96);
  });
  renderFactors();
  toast(
    name === 'strong' ? 'Dials set to a strong footing' : name === 'rocky' ? 'Dials set to a rocky patch' : 'Dials set to a mixed read'
  );
}

/* ---------------- running ---------------- */

function payloadFrom(run) {
  return {
    s: run.scenarioId,
    v: run.values.map((n) => Math.round(n)),
    a: run.names[0],
    b: run.names[1],
    d: run.startDate,
    y: run.years,
    t: run.title,
    seed: run.seed,
  };
}

function runSimulation({ reroll = false } = {}) {
  if (reroll) state.seed = randomSeed();
  const scenario = getScenario(state.scenarioId);
  const values = state.values.map((n) => clamp(Number(n) || 0, 0, 100));
  const seed = hashSeed(
    JSON.stringify([state.scenarioId, values, state.names, state.startDate, state.years, state.seed])
  );

  const result = simulate({ scenario, values, years: state.years, trials: TRIALS, seed });
  const levers = computeLevers({ scenario, values, years: state.years, seed, baseProb: result.prob });
  const endLabel = formatDate(addYears(state.startDate, state.years));
  const timeline = buildTimeline({
    scenario,
    names: state.names,
    values,
    years: state.years,
    result,
    seed,
    endLabel,
  });

  state.run = {
    scenarioId: state.scenarioId,
    values,
    names: [...state.names],
    startDate: state.startDate,
    years: state.years,
    seed: state.seed,
    title: state.title,
    endLabel,
    result,
    levers,
    timeline,
  };

  renderResults(state.run);
  showScreen('result');
  try {
    history.replaceState(null, '', `#s=${encodePayload(payloadFrom(state.run))}`);
  } catch (err) {
    /* history is unavailable in some sandboxes; the run still works */
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function runWithBusy(options) {
  const label = els.run.querySelector('span');
  els.run.disabled = true;
  els.run.classList.add('is-busy');
  label.textContent = `Simulating ${TRIALS.toLocaleString('en-US')} futures`;
  els.runNote.textContent = 'Crunching months, drifting dials…';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      try {
        runSimulation(options);
      } finally {
        els.run.disabled = false;
        els.run.classList.remove('is-busy');
        label.textContent = 'Run the simulation';
        els.runNote.textContent = `${TRIALS.toLocaleString('en-US')} futures · monthly steps`;
      }
    });
  });
}

function showScreen(which) {
  els.setup.classList.toggle('is-active', which === 'setup');
  els.result.classList.toggle('is-active', which === 'result');
}

/* ---------------- result rendering ---------------- */

function renderResults(run) {
  const scenario = getScenario(run.scenarioId);
  const verdict = verdictFor(run.result.prob);
  els.resultEyebrow.textContent = `${scenario.label} · ${run.years}-year simulation`;
  els.resultTitle.textContent = run.title || scenario.question(run.names[0], run.names[1], run.years);
  els.resultMeta.textContent = `${formatDate(run.startDate)} → ${run.endLabel} · ${run.result.trials.toLocaleString('en-US')} futures · seed ${run.seed.toString(16)}`;
  renderVerdict(run, verdict);
  renderChart(run);
  renderSplit(run);
  renderLevers(run);
  renderFactorReads(run);
  renderTimeline(run);
}

function renderVerdict(run, verdict) {
  const r = run.result;
  const pct = Math.round(r.prob * 100);
  const survivors = Math.round(r.prob * r.trials);
  const scenario = getScenario(run.scenarioId);
  els.verdict.className = `verdict card tone-${verdict.tone}`;
  els.verdict.style.setProperty('--tone', TONE[verdict.tone]);
  els.verdict.innerHTML = `
    <div class="verdict-main">
      <div class="big-number">${pct}<em>%</em></div>
      <div class="verdict-badge">${esc(verdict.label)}</div>
      <p class="verdict-line">${esc(verdict.line)}</p>
    </div>
    <div class="verdict-stats">
      <div class="stat"><span class="stat-label">Futures that hold</span><span class="stat-value">${survivors.toLocaleString('en-US')}<i> / ${r.trials.toLocaleString('en-US')}</i></span></div>
      <div class="stat"><span class="stat-label">Median split</span><span class="stat-value">${r.medianEndYear ? `year ${r.medianEndYear}` : 'past the horizon'}</span></div>
      <div class="stat"><span class="stat-label">Roughest stretch</span><span class="stat-value">year ${r.riskYear}</span></div>
      <p class="verdict-foot">${esc(run.names[0])} &amp; ${esc(run.names[1])} · ${esc(scenario.verb)} on ${esc(run.endLabel)}</p>
    </div>`;
}

function renderChart(run) {
  const r = run.result;
  const W = 880;
  const H = 300;
  const L = 46;
  const R = 18;
  const T = 20;
  const B = 40;
  const M = r.months;
  const x = (m) => L + (m / M) * (W - L - R);
  const y = (p) => T + (1 - p) * (H - T - B);

  const pts = [];
  const step = Math.max(1, Math.floor(M / 420));
  for (let m = 0; m <= M; m += step) pts.push(`${x(m).toFixed(1)},${y(r.survival[m]).toFixed(1)}`);
  if (M % step !== 0) pts.push(`${x(M).toFixed(1)},${y(r.survival[M]).toFixed(1)}`);
  const line = `M ${pts.join(' L ')}`;
  const area = `${line} L ${x(M).toFixed(1)},${y(0)} L ${x(0).toFixed(1)},${y(0)} Z`;

  let grid = '';
  [0, 0.25, 0.5, 0.75, 1].forEach((p) => {
    grid += `<line class="chart-grid" x1="${L}" y1="${y(p)}" x2="${W - R}" y2="${y(p)}"/>`;
    grid += `<text class="chart-axis" x="${L - 9}" y="${y(p) + 3}" text-anchor="end">${Math.round(p * 100)}%</text>`;
  });

  const tickStep = r.years <= 12 ? 1 : Math.ceil(r.years / 10);
  let ticks = `<text class="chart-axis" x="${L}" y="${H - 14}" text-anchor="middle">now</text>`;
  for (let yr = tickStep; yr <= r.years; yr += tickStep) {
    ticks += `<text class="chart-axis" x="${x(yr * 12)}" y="${H - 14}" text-anchor="middle">${yr}y</text>`;
  }

  const rx1 = x(Math.max(0, (r.riskYear - 1) * 12));
  const rx2 = x(Math.min(M, r.riskYear * 12));
  const risk = `<rect class="chart-risk" x="${rx1}" y="${T}" width="${Math.max(2, rx2 - rx1)}" height="${H - T - B}"/>
    <line class="chart-risk-line" x1="${rx1}" y1="${T}" x2="${rx1}" y2="${H - B}"/>
    <text class="chart-risk-label" x="${Math.min(rx1 + 6, W - 110)}" y="${T + 12}">roughest year</text>`;

  els.chartWrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Share of futures still together over time">
    <defs>
      <linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7fe3b5" stop-opacity=".26"/>
        <stop offset="100%" stop-color="#7fe3b5" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${grid}${risk}
    <path d="${area}" fill="url(#curve-fill)"/>
    <path d="${line}" class="chart-line"/>
    ${ticks}
    <line class="chart-guide" id="chart-guide" x1="0" y1="${T}" x2="0" y2="${H - B}"/>
    <circle class="chart-dot" id="chart-dot" r="4" cx="0" cy="0"/>
  </svg>`;

  els.chartReadout.textContent = 'Hover the curve';

  const svg = els.chartWrap.querySelector('svg');
  const guide = svg.querySelector('#chart-guide');
  const dot = svg.querySelector('#chart-dot');
  const verb = getScenario(run.scenarioId).verb;
  const hide = () => {
    guide.style.opacity = '0';
    dot.style.opacity = '0';
  };

  svg.addEventListener('pointermove', (event) => {
    const rect = svg.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    const m = Math.round(((ratio * W - L) / (W - L - R)) * M);
    if (m < 0 || m > M) {
      hide();
      return;
    }
    const p = r.survival[m];
    const px = x(m);
    guide.setAttribute('x1', px);
    guide.setAttribute('x2', px);
    guide.style.opacity = '1';
    dot.setAttribute('cx', px);
    dot.setAttribute('cy', y(p));
    dot.style.opacity = '1';
    const yr = m / 12;
    els.chartReadout.textContent =
      m < 12
        ? `Month ${Math.max(1, m)} · ${Math.round(p * 100)}% ${verb}`
        : `Year ${yr.toFixed(1)} · ${Math.round(p * 100)}% ${verb}`;
  });
  svg.addEventListener('pointerleave', () => {
    hide();
    els.chartReadout.textContent = 'Hover the curve';
  });
}

function renderSplit(run) {
  const r = run.result;
  const buckets = [];
  if (r.years <= 10) {
    for (let yr = 1; yr <= r.years; yr++) buckets.push({ label: String(yr), count: r.endByYear[yr] || 0 });
  } else {
    const size = Math.ceil(r.years / 10);
    for (let start = 1; start <= r.years; start += size) {
      let count = 0;
      for (let yr = start; yr < start + size && yr <= r.years; yr++) count += r.endByYear[yr] || 0;
      const end = Math.min(r.years, start + size - 1);
      buckets.push({ label: start === end ? String(start) : `${start}–${end}`, count });
    }
  }
  const max = Math.max(1, ...buckets.map((b) => b.count));
  const share = Math.round((r.ended / r.trials) * 100);

  els.splitCard.innerHTML = `
    <div class="card-head">
      <h2>When futures end</h2>
      <p>${r.ended.toLocaleString('en-US')} of ${r.trials.toLocaleString('en-US')} futures end before the horizon — ${share}% of the sample.</p>
    </div>
    <div class="bars">${buckets
      .map(
        (b) => `<div class="bar" title="Year ${b.label}: ${b.count.toLocaleString('en-US')} futures">
          <i style="height:${Math.max(2, (b.count / max) * 100)}%"></i><b>${b.label}</b>
        </div>`
      )
      .join('')}</div>
    <p class="split-foot">${r.medianEndYear ? `Median split: year ${r.medianEndYear}` : 'No simulated future ended in this window.'}${
    r.modeYear ? ` · Busiest year: ${r.modeYear}` : ''
  } · bars count years since ${formatDate(run.startDate)}.</p>`;
}

function renderLevers(run) {
  const { improvements, vulnerability } = run.levers;
  const base = Math.round(run.levers.base * 100);
  const verb = getScenario(run.scenarioId).verb;

  const items = improvements.length
    ? improvements
        .map(
          (l) => `<li class="lever">
        <div class="lever-top"><span>${esc(l.label)}</span><span class="delta">+${Math.round(l.delta * 100)} pts</span></div>
        <div class="lever-detail">Push ${esc(l.label.toLowerCase())} to ${l.target} → ${Math.round(l.prob * 100)}% ${esc(verb)} (from ${base}%).</div>
        <button type="button" class="btn-tiny" data-lever="${l.key}" data-target="${l.target}">Try this future</button>
      </li>`
        )
        .join('')
    : `<li class="lever"><div class="lever-detail">No single dial moves the answer much from here — the outcome is spread across everything.</div></li>`;

  const vuln =
    vulnerability && vulnerability.delta > 0.015
      ? `<p class="vuln">Biggest vulnerability: <b>${esc(vulnerability.label.toLowerCase())}</b> at ${Math.round(
          vulnerability.current
        )}. Drop it to ${vulnerability.target} and the odds fall to ${Math.round(vulnerability.prob * 100)}%.</p>`
      : '';

  els.leverCard.innerHTML = `
    <div class="card-head">
      <h2>What would move the needle</h2>
      <p>Each dial pushed to its best setting, everything else held still.</p>
    </div>
    <ul class="levers">${items}</ul>${vuln}`;
}

function renderFactorReads(run) {
  const rows = run.result.contributions
    .map((c) => {
      const risk = Math.round(c.risk);
      const cls = risk <= 0 ? 'pos' : 'neg';
      const label = risk === 0 ? '0%' : `${risk > 0 ? '+' : '−'}${Math.abs(risk)}%`;
      return `<li class="factor-read">
        <span class="fr-label">${esc(c.label)}</span>
        <span class="fr-bar"><i style="width:${Math.round(c.value)}%"></i></span>
        <span class="fr-eff ${cls}">${label}</span>
      </li>`;
    })
    .join('');

  els.factorCard.innerHTML = `
    <div class="card-head">
      <h2>What is pushing the odds</h2>
      <p>Each dial's effect on the monthly risk at the value you set.</p>
    </div>
    <ul class="factor-reads">${rows}</ul>
    <p class="legend-note">Green lowers the chance of the situation ending, coral raises it. Each bar is that dial's current value.</p>`;
}

function renderTimeline(run) {
  els.timelineCard.innerHTML = `
    <div class="card-head">
      <h2>One simulated path</h2>
      <p>A plausible sequence drawn from the dials that pull hardest.</p>
    </div>
    <ol class="timeline">${run.timeline
      .map(
        (b) => `<li class="beat">
        <div class="beat-year">Year ${b.year} · ${esc(b.phase)}</div>
        <div class="beat-title">${esc(b.title)}</div>
        <p class="beat-body">${esc(b.body)}</p>
      </li>`
      )
      .join('')}</ol>`;
}

/* ---------------- saved runs ---------------- */

function readStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function writeStore(items) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(items));
  } catch (err) {
    toast('This browser would not store the run');
  }
}

function renderLibrary() {
  const items = readStore();
  els.library.hidden = items.length === 0;
  els.libraryList.innerHTML = items
    .map((item) => {
      const pct = Math.round(item.prob * 100);
      const cls = pct >= 60 ? '' : pct >= 45 ? 'mid' : 'low';
      return `<div class="saved" data-id="${item.id}" role="button" tabindex="0" aria-label="Open ${esc(item.title)}">
        <button class="saved-del" data-del="${item.id}" type="button" aria-label="Delete saved run">×</button>
        <span class="saved-prob ${cls}">${pct}%</span>
        <span class="saved-title">${esc(item.title)}</span>
        <span class="saved-meta">${esc(item.names[0])} &amp; ${esc(item.names[1])} · ${item.years}y · saved ${shortDate(item.savedAt)}</span>
      </div>`;
    })
    .join('');
}

function saveRun() {
  const run = state.run;
  if (!run) return;
  const items = readStore();
  items.unshift({
    id: `${Date.now()}`,
    savedAt: new Date().toISOString(),
    title: run.title,
    scenarioId: run.scenarioId,
    names: run.names,
    startDate: run.startDate,
    years: run.years,
    values: run.values.map((n) => Math.round(n)),
    seed: run.seed,
    prob: run.result.prob,
  });
  writeStore(items.slice(0, 24));
  renderLibrary();
  toast('Saved to your shelf');
}

function openSaved(id) {
  const item = readStore().find((i) => i.id === id);
  if (!item) return;
  applyRun({
    s: item.scenarioId,
    v: item.values,
    a: item.names[0],
    b: item.names[1],
    d: item.startDate,
    y: item.years,
    t: item.title,
    seed: item.seed,
  });
}

function deleteSaved(id) {
  const items = readStore();
  const target = items.find((i) => i.id === id);
  if (!target) return;
  if (!window.confirm(`Delete “${target.title}”?`)) return;
  writeStore(items.filter((i) => i.id !== id));
  renderLibrary();
  toast('Run deleted');
}

/* ---------------- share / restore ---------------- */

function applyRun(payload, { run = true } = {}) {
  if (!payload || typeof payload !== 'object') return;
  state.scenarioId = getScenario(payload.s).id;
  state.names = [payload.a || 'Person A', payload.b || 'Person B'];
  state.startDate = /^\d{4}-\d{2}-\d{2}$/.test(payload.d || '') ? payload.d : todayISO();
  state.years = clamp(Number(payload.y) || 10, 1, 30);
  state.seed = Number(payload.seed) || randomSeed();
  state.titleTouched = Boolean(payload.t);
  state.title = payload.t || '';
  const scenario = getScenario(state.scenarioId);
  state.values = scenario.factors.map((f, i) => clamp(Number(payload.v?.[i] ?? f.start), 0, 100));
  syncForm();
  if (run) runSimulation();
}

function readHash() {
  if (!location.hash.startsWith('#s=')) return null;
  return decodePayload(location.hash.slice(3));
}

async function copyLink() {
  if (!state.run) return;
  const hash = `#s=${encodePayload(payloadFrom(state.run))}`;
  const url = `${location.origin}${location.pathname}${hash}`;
  try {
    await navigator.clipboard.writeText(url);
    toast('Link copied — it carries every dial');
  } catch (err) {
    try {
      history.replaceState(null, '', hash);
    } catch (e) {
      /* ignore */
    }
    toast('Link is in the address bar');
  }
}

function newScenario() {
  state.titleTouched = false;
  state.run = null;
  state.seed = randomSeed();
  setScenario(state.scenarioId);
  syncForm();
  try {
    history.replaceState(null, '', location.pathname);
  } catch (err) {
    /* ignore */
  }
  showScreen('setup');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------- wiring ---------------- */

function wire() {
  els.builder.addEventListener('submit', (event) => {
    event.preventDefault();
    if (els.run.disabled) return;
    state.names = [els.nameA.value.trim() || 'Person A', els.nameB.value.trim() || 'Person B'];
    runWithBusy();
  });

  els.typeGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.type');
    if (!button) return;
    setScenario(button.dataset.id);
  });

  els.title.addEventListener('input', () => {
    state.title = els.title.value;
    state.titleTouched = true;
  });

  els.nameA.addEventListener('input', () => {
    state.names[0] = els.nameA.value.trim();
    syncTitle();
  });
  els.nameB.addEventListener('input', () => {
    state.names[1] = els.nameB.value.trim();
    syncTitle();
  });

  els.startDate.addEventListener('change', () => {
    state.startDate = els.startDate.value || todayISO();
    updateEndHint();
  });

  els.years.addEventListener('input', () => {
    state.years = clamp(Number(els.years.value) || 10, 1, 30);
    updateEndHint();
    syncTitle();
  });

  els.presets.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-preset]');
    if (button) applyPreset(button.dataset.preset);
  });

  els.factorGrid.addEventListener('input', (event) => {
    const input = event.target.closest('input[type="range"]');
    if (!input) return;
    const wrap = input.closest('.factor');
    const index = Number(wrap.dataset.index);
    const value = Number(input.value);
    state.values[index] = value;
    wrap.querySelector('output').textContent = value;
    input.style.setProperty('--pct', `${value}%`);
  });

  els.back.addEventListener('click', () => {
    showScreen('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  els.rerun.addEventListener('click', () => {
    runWithBusy({ reroll: true });
    toast('Fresh luck, same dials');
  });

  els.newRun.addEventListener('click', newScenario);

  els.saveRun.addEventListener('click', saveRun);
  els.copyLink.addEventListener('click', copyLink);

  els.leverCard.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-lever]');
    if (!button) return;
    const scenario = getScenario(state.scenarioId);
    const index = scenario.factors.findIndex((f) => f.key === button.dataset.lever);
    if (index < 0) return;
    state.values[index] = Number(button.dataset.target);
    runWithBusy();
    toast(`${scenario.factors[index].label} set to ${button.dataset.target}`);
  });

  els.libraryList.addEventListener('click', (event) => {
    const del = event.target.closest('button[data-del]');
    if (del) {
      event.stopPropagation();
      deleteSaved(del.dataset.del);
      return;
    }
    const card = event.target.closest('.saved');
    if (card) openSaved(card.dataset.id);
  });

  // a shared link pasted into an open tab should restore that run
  window.addEventListener('hashchange', () => {
    const payload = readHash();
    if (payload) applyRun(payload);
  });

  els.libraryList.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('.saved');
    if (!card) return;
    event.preventDefault();
    openSaved(card.dataset.id);
  });
}

/* ---------------- boot ---------------- */

function init() {
  state.startDate = todayISO();
  renderTypes();
  setScenario('marriage');
  syncForm();
  wire();
  const shared = readHash();
  if (shared) {
    applyRun(shared);
  } else {
    renderLibrary();
  }
}

init();
