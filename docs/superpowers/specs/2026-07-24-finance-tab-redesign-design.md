# Finance Tab Redesign — Design

## Problem

The Finance tab (`FinanceSection` in `app.jsx`) was built for Jayden's own complex
budgeting (GoTab shift income, hourly-rate math, forecasting) and carried over to
Maya's copy mostly unchanged. It's dense: a 4-metric hero strip, a separate
burn-rate strip, an Income Sources card, an Upcoming Bills card, an Expenses card
(which *also* lists recurring bills — duplicating Upcoming Bills), and a Savings
Goal card. Adding a bill vs. a one-off expense are two different forms in two
different places (the one-off form is always visible; recurring entries are
behind a "Manage" toggle).

Root problem for Maya: too many steps to do simple things, not a lack of
visual polish. The expense category list (`Bills / Addiction / Other`) is also a
leftover from Jayden's own setup, not something intended for her.

## Goals

- She should always know two things without digging: what she got paid this
  month, and what's left after bills + the random one-off transactions she
  racks up in between paychecks.
- Adding either a one-off transaction or a recurring bill should be one form,
  one button, in one place.
- Bills should not be listed twice.
- Power-user numbers (burn rate, disposable-income breakdown, income-source
  detail) stay available but tucked away, not on by default.
- No data loss, no math rewrite — this is a restructuring of presentation and
  workflow, not the underlying calculations.

## Non-goals

- Not changing how income/expense/savings-goal math is calculated.
- Not touching the Invest, Uni, Personal, or Shopping tabs.
- Not building a "Simple vs Detailed" mode toggle (rejected in favor of one
  coherent view with a collapsible advanced section).

## Design

### Layout (top to bottom)

1. Month navigator — unchanged (`← prev / July 2026 / next →`)
2. **Hero card** — the numbers she needs daily
3. **Bills & Expenses** — one merged list, one add flow
4. **Savings Goal** — kept close to current design, reworded/restyled
5. **Details** (collapsed by default) — income sources, hourly rate, burn rate,
   full disposable-income math

### Hero card

Replaces the 4-chip hero strip + separate burn-rate strip with one card:

- **"Paid $X this month"** — her income, always visible as the anchor number
- **"$Y left"** — the headline number: income − bills − all spending so far
  this month (bills + one-off transactions combined)
- **"$Z spent across N transactions this month"** — makes the random/irregular
  spending explicitly visible as its own line, not buried inside a derived
  number
- Thin progress bar: days elapsed in the month vs. % of pay spent, so she can
  see at a glance whether she's burning through it faster than the month is
  passing
- Soft warning tint on the card if projected month-end spend exceeds income
  (reuses the existing over/under color logic from today's burn-rate strip)

All figures are computed from data that already exists (`totalIncome`,
`totalExpenses`, `allThisMonth.length`, `dailyRate`/`projectedMonthly` for the
progress bar and warning tint) — no new state.

### Bills & Expenses (merged)

- One card, one list, replacing "Upcoming Bills" + the Recurring/One-off split
  inside "Expenses"
- Sort: overdue or due-soon recurring bills first, then everything else
  reverse-chronological
- Each row: name, category, amount; recurring rows additionally show a
  "due in Nd" badge instead of living in a separate section
- **One "+ Add" button** opens one small form: name, amount, category, and a
  toggle "One-off / Repeats monthly" — the due-day field only appears when
  "Repeats monthly" is selected
- Tap a row to edit inline (same pencil/× affordance as today, one place
  instead of two)
- "Skip this month" stays for recurring bills (e.g. a paused subscription),
  shown as a small "skip" link on that row
- Categories: **Bills / Food / Fun / Other** (replacing `Bills / Addiction /
  Other`)

### Savings Goal

Unchanged in substance — she has shift work, so the existing "Remaining / Per
month / Shifts needed" breakdown stays (shifts-needed uses her hourly rate,
still relevant). Restyled to match the simpler visual language of the rest of
the page; wording lightly cleaned up.

### Details (collapsed by default)

A single expandable card at the bottom holding what a power user (Jayden)
wants but she doesn't need daily:

- Income sources breakdown (per-source amounts) + hourly rate field
- Daily average spend / projected month-end total (today's burn-rate strip)
- Full income − bills − one-offs − savings-commitment math, spelled out

Collapsed by default. Expand when helping her or checking numbers directly.

### Data migration

- One-time, on load: any expense or recurring template with `cat === "Addiction"`
  is relabeled to `"Other"`. No data is dropped.
- `CATS` constant becomes `["Bills","Food","Fun","Other"]`.
- No other data-shape changes. `data.finance` fields (`sources`, `expenses`,
  `recurringTemplates`, `monthlyRecurringOverrides`, `monthlyIncome`,
  `hourlyRate`, `savingsGoal`, `monthlyBudget`) are all read/written exactly as
  today.

### Error handling

- Existing validation path (`window.DataValidator.validate("financeEntry", ...)`
  with toast on failure) is preserved for the merged add form.
- Empty states preserved: "Nothing added yet", "No recurring bills set", savings
  goal setup prompt when no goal exists.
- Category migration is defensive — runs only if an `"Addiction"`-tagged entry
  is found, otherwise a no-op.

## Testing / verification

- `node build.js` must complete with no errors after each edit.
- Manual pass in the running local dashboard (`http://127.0.0.1:8000/dashboard.html`)
  covering: hero card renders correct numbers against known seed data; adding a
  one-off transaction and a recurring bill via the single form; editing and
  deleting a row; skipping/restoring a recurring bill; expanding/collapsing
  Details; savings goal setup and progress view; mobile layout (`mob` prop path)
  for all of the above.
- Check browser console for errors after each interaction.
- Confirm no `"Addiction"` category surfaces anywhere post-migration.
