# PRABANDHANA AI — Resilient Supply Chain POC

Responsive HTML, CSS, Bootstrap and JavaScript prototype for a three-echelon network with a seven-day Meridian Components supplier shutdown.

## Run
Open `index.html` directly or serve this folder with a static web server. Bootstrap, Chart.js, Firebase and fonts are CDN-loaded.

## Features
- Supply-chain overview, risk alert, four specialist agent panels and coordinator planner approval.
- Scenario workbench compares reorder rules, optimization-only and coordinated multi-agent strategy under the same demand, outage and alternate capacity inputs.
- Line chart, evaluation table, CSV export, live local clock, INR/USD/EUR/GBP/JPY display, English/Hindi title labels, dark theme and speech synthesis toggle.
- Registration captures name, email, product, mobile, company, rating, address and multiple image/video file selections.
- `network_dataset.csv` contains sample demand, inventory, capacity, lead time, transport cost, unit value, service target and supplier fields for Tier 1/2/3 rows. `scenario.json` records disruption, constraints, costs and baseline metrics.

## Persistence / safety
Firebase config is embedded in `app.js`. When Firestore is reachable and its rules permit writes, registrations go to `pilotRegistrations`; otherwise they are saved in browser localStorage. Media selection is previewed and only file metadata is saved; configure Firebase Storage separately to upload media. Configure authentication, validation, and least-privilege Firestore rules before collecting real personal data. Public Firebase web config is not authorization.

## Prototype limitations
The dataset and baseline values are synthetic. UI simulation uses deterministic illustrative formulas, not a mathematical solver. Agent panels demonstrate roles, and approval is a UI state only; no supply action executes. Currency conversion rates are embedded indicative values, not live FX. The clock is live; supplier telemetry is simulated.
