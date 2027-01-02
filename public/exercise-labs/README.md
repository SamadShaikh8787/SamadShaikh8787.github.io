# Red team exercise labs

Two browser projects by Samad Matin Shaikh. Both use fictional records. No agent, target connection or external service is involved.

## [Alert Replay](https://samadshaikh8787.github.io/exercise-labs/#replay)

**Question** — Which exercise steps have corresponding detection evidence?

Sort both timelines by elapsed seconds. For each step, consume the first unused alert with identical host and signal in the inclusive interval from step time to step time plus the window. Stable input order breaks ties. Inputs are capped at 1,000 records per list for this quadratic reference implementation.

At 30 seconds, E1 and E4 match. Raise the window to 44 seconds to include A2. A3 belongs to a different host. An unused alert needs investigation before classifying it as noise. Clock drift and missing telemetry can produce gaps. A match shows correlation only.

## [Scope Review](https://samadshaikh8787.github.io/exercise-labs/#scope)

**Question** — Does each proposed exercise activity satisfy the supplied rules of engagement?

Review exact asset and activity names, exclusions, ticket equality, the half-open time interval and a global stop. Every failed check appears in the report. P1 passes at the start boundary. P2 is explicitly excluded, P3 is at the end boundary and P4 has a different ticket. Declare a stop to hold all four.

The model checks consistency only. It cannot authenticate approvals, establish ownership or enforce a stop outside this page.

## Reproduce locally

From the repository root with Node.js 20+ and Python 3 installed, run

```sh
node --test public/exercise-labs/labs.test.js
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open http://127.0.0.1:8000/exercise-labs/ and expand **Edit exercise data**. IDs must be unique per list. Use integer seconds and synthetic labels. Reports include the full input and results. Refresh to clear edits.
