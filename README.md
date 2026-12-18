# PRABANDHANA AI — Resilient Supply Chain POC

A responsive, browser-based supply-chain resilience control tower for a reproducible seven-day critical-supplier shutdown scenario. Built with HTML, CSS, Bootstrap 5, JavaScript and Chart.js.

## Run it

Open `index.html` in a modern browser. The CSS framework, font, and chart library are loaded from CDNs, so the page needs an internet connection on first use. No server or build step is required. Downloadable dataset is in `data/supply_chain_network.csv`.

## Included

- Dashboard with line chart, live-style activity indicators, KPI cards and scenario banner.
- Demand, inventory, supplier-risk and logistics agent summaries plus a constraint-reconciling coordinator.
- Side-by-side agent-coordinated, reorder-rule and optimization-only comparisons on the same illustrative scenario.
- Planner approval/rejection controls, what-if simulation interaction and rationale/assumption modals.
- INR, USD, EUR, GBP and JPY currency display options; English, Hindi, Tamil and Bengali selectors; browser text-to-speech voice support; light/dark theme toggle.
- Reproducible sample network data with supplier capacity, disruption capacity, lead time, cost, inventory, demand, reorder/safety stock, service floor, risk and qualification fields.
- Evaluation snapshot for fill rate, backorders, total cost, recovery time, inventory days, violations, runtime and plan stability.

## Demo assumptions

The data and results are illustrative and deterministic sample values, suitable for a POC demonstration only. The interface demonstrates the proposed workflow, not a connected planning engine. Runtime values, agent findings, plan outputs and chart series are pre-populated. “Run what-if” is an interface simulation; it does not execute a mathematical solver. Planner approval is likewise a demo state and does not submit orders.

A production extension should ingest versioned demand, inventory, capacity, lead time, transport cost and service constraints; implement reorder and constrained optimization baselines; record agent inputs/outputs in a shared schema; enforce permissions and coordinator validation; and persist planner approvals and audit history. Validate data freshness, units, qualified alternate suppliers and feasible capacities. Keep a human approval gate before procurement or logistics execution.

## Dataset field guide

`base_capacity_units` and `disruption_capacity_units` are per planning period, `lead_time_days` and `alternate_lead_time_days` express supplier replenishment lead times, and costs are in INR per unit. `service_floor_pct` is the minimum target for the applicable customer region. Boolean `qualified` gates alternate sourcing. Data is fictitious and should not be used for real purchasing decisions.

## Firebase live updates

The provided Firebase web configuration is in `firebase-config.js`. `firebase-live.js` listens in real time to Firestore document `dashboard/live` and updates the fill-rate KPI, avoided backorders, incremental cost, recovery time, chart series, approval state and last-updated stamp. Planner approve/reject decisions write the `approval` field to that document. Firebase setup requires the Firestore database to be enabled and suitable Firestore Security Rules. For a demo document, fields may include:

```json
{
  "fillRate": 96.8,
  "backordersAvoided": 1240,
  "incrementalCostLakh": 4.82,
  "recoveryDays": 5.2,
  "chartLabels": ["Day 1", "Day 2", "Day 3"],
  "coordinatedFill": [98, 91, 83],
  "reorderFill": [98, 88, 78]
}
```

Do not enable unrestricted public writes in production. Use Firebase Authentication and least-privilege Firestore rules to restrict planner decisions to authorized users. The web API key is a project identifier, not an authorization mechanism. If Firebase is not configured or accessible, the page falls back to its bundled demo values.
