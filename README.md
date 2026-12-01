# Horizon — a future simulator

Horizon is a no-build, browser-only app that simulates thousands of possible
futures for a relationship, friendship, family bond or business partnership, and
reports how many of them are still standing at a chosen date.

Ask it the kind of question you would ask a fortune teller, but answer it with a
model: *John and Jade, married, as of 23 April 2021 — still married in 2031?*

## Run it

The app is three static files (`index.html`, `styles.css`, `sim.js`, `app.js`)
and needs no build step, no dependencies and no backend:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` straight from disk also
works in most browsers, though ES modules may be blocked by the `file://` origin.

## What it does

1. **Pick a model.** Marriage, dating, friendship, family or a founder
   partnership. Each has its own factors, baseline risk and expected rough patch.
2. **Set the dials.** Eight factors per model (trust, repair, money strain, life
   load, market demand, …), each from 0 to 100, plus the start date and a horizon
   of 1–30 years.
3. **Run it.** 6,000 independent futures are simulated month by month. Every year
   the dials drift with luck; every month the combined strain sets the chance the
   situation ends. The result is the share of futures still intact at the horizon.

The report shows the headline probability and verdict, a survival curve you can
scrub, when ending futures tend to end, which single dial would move the answer
most (with a one-click "try this future"), each dial's effect on the monthly
risk, and a plausible narrative timeline drawn from the strongest and weakest
dials.

Runs are deterministic: the same inputs always produce the same result. A share
link carries every dial, date, name and seed, and saved runs live in
`localStorage` in your browser.

## Honesty note

This is a toy model built for thinking, not a forecast. It knows nothing about
the people involved beyond the dials you set, it cannot see the future, and it
can be wrong in both directions. Nothing is uploaded anywhere and no network
request is made.

## Files

- `index.html` — the shell: setup screen, result screen, copy.
- `styles.css` — all styling.
- `sim.js` — the deterministic engine: scenario definitions, Monte Carlo,
  lever analysis, narrative templates. Pure functions, no DOM.
- `app.js` — UI wiring, chart rendering, saved runs, share links.
- `archive/panel-and-plot.html` — the previous app that lived at this path,
  kept for reference only (it is not served).
