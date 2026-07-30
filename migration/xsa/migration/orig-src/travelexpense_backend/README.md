# Travel and Expense Reimbursement — Backend (XSC, for HANA Web-based Development Workbench)

This is the standalone HANA XS Classic package: `db/` (tables, sequences,
roles, indices, a view, a calculation view, a table type, and four
procedures) plus `services/` (one `.xsodata`, four `.xsjs`). It has no UI —
it's imported directly into the HANA repository and exposes HTTP endpoints
that the separate frontend project consumes through a destination.

## Structure
```
.xsapp / .xsaccess / .xsprivileges   — root package descriptors (this whole
                                        folder becomes the "travelexpense"
                                        package once imported)
db/
  travelexpense.hdbschema            — schema TRAVELEXPENSE
  tables/                            — Employee, TravelRequest, ExpenseClaim,
                                        ExpensePolicy, ApprovalLog
  sequences/                         — 4x ID generators
  roles/                             — Employee / Manager / Finance
  indices/                           — status-column indices
  views/VExpenseClaimDetail.hdbview
  calculationviews/CV_ExpenseSummaryByDept.hdbcalculationview
  tabletypes/OverLimitExpenseResult.hdbstructure
  data/                              — .csv + .hdbtabledata seed pairs for
                                        all 5 tables
  procedures/                        — SubmitTravelRequest, ProcessTravelApproval,
                                        ProcessExpenseApproval, GetOverLimitExpenses
services/
  travelexpense.xsodata              — plain-CRUD OData over all 5 tables +
                                        2 read-only reporting entities
  submitrequest.xsjs
  travelapproval.xsjs
  expenseapproval.xsjs
  overlimitexpenses.xsjs
```

## Importing into the HANA Web-based Development Workbench

1. In the Workbench (`https://<host>:<port>/sap/hana/ide/`), open the
   **Repository** perspective and import this folder as a new package —
   e.g. name it `travelexpense`. Folder hierarchy = package hierarchy, so
   `db/` and `services/` become sub-packages automatically.
2. **Activate in dependency order** (the Workbench will generally figure
   this out if you activate the whole package at once, but if you hit
   errors doing it piecemeal, follow this order):
   1. `db/tables/*.hdbtable`
   2. `db/sequences/*.hdbsequence`
   3. `db/indices/*.hdbindex`
   4. `db/roles/*.hdbrole`
   5. `db/views/*.hdbview`
   6. `db/calculationviews/*.hdbcalculationview`
   7. `db/tabletypes/*.hdbstructure`
   8. `db/procedures/*.hdbprocedure`
   9. `services/*.xsodata` and `services/*.xsjs`
3. Activate `db/data/*.hdbtabledata` to seed all five tables. The seed set
   tells a small story on purpose — one trip fully approved & reimbursed,
   one waiting on Finance, one waiting on a Manager — so every screen in
   the frontend has something to show immediately.
4. Confirm the OData service resolves at
   `https://<host>:<port>/travelexpense/services/travelexpense.xsodata/` and
   the XSJS endpoints resolve alongside it (e.g.
   `.../services/submitrequest.xsjs`).

## Exposing this to the frontend via destination

The frontend project never talks to this backend directly by hostname — it
goes through a destination named `travelexpense_backend`. Once this package
is activated and reachable:

1. In BTP Cockpit (Neo subaccount) → Connectivity → Destinations → create
   `travelexpense_backend` pointing at this package's `services/` path
   (see the frontend README for the exact fields).
2. If the HANA host is only reachable on an internal network (common for
   on-premise-style Neo HANA instances, as opposed to a self-provisioned
   HANA MDC on the public network), you'll need a Cloud Connector TCP
   channel — a plain "Internet" proxy type destination won't resolve.

## Why this project has more XSC artifact variety than a minimal CRUD app

It's deliberately built to exercise several distinct migration-tool code
paths in one place:

| Artifact | Migration-tool challenge |
|---|---|
| `.hdbtable` w/ CHECK constraints | baseline — should map to CDS entities cleanly |
| `.hdbrole` | CAP's `@requires`/`@restrict` model is structurally different |
| `.hdbview` (plain SQL) | usually maps to a CDS view fairly directly |
| `.hdbcalculationview` (graphical) | no CDS equivalent for the graphical calc engine |
| `.hdbprocedure`, scalar OUT (3x) | no CAP equivalent; typically becomes a custom handler |
| `.hdbprocedure`, table OUT (1x) | different conversion path again from scalar-OUT |
| `.xsodata` | should convert to CDS + generated service |
| `.xsjs` (4x, all procedure-delegation) | the hardest case — hand-written HTTP logic calling SQLScript |

## Business logic implemented (per the use-case doc)

- **`SubmitTravelRequest`** — sets status to "Waiting for Manager Approval",
  stamps `REQUESTED_ON` with the current date, defaults
  `ADVANCE_AMOUNT_APPROVED` to 0.00.
- **`ProcessTravelApproval`** — branching approval state machine: a
  rejection at either stage ends the flow immediately; a manager approval
  routes to Finance only if an advance was requested; every decision is
  logged to `ApprovalLog`.
- **`ProcessExpenseApproval`** — looks up the matching `ExpensePolicy` row
  (by expense type + travel type), flags a claim `OVER_LIMIT` when the
  requested amount exceeds the cap, hard-caps the approved amount at the
  policy limit regardless of what finance tries to key in, then rolls
  approved amounts up into `TravelRequest.REIMBURSED_AMOUNT`.
- **`GetOverLimitExpenses`** — table-output procedure for a policy-exceptions
  report, backed by the `OverLimitExpenseResult` table type.
