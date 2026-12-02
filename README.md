# Queueing and Inventory Simulation

A discrete-event simulation study comparing service efficiency and inventory policies using Microsoft Excel and a reproducible JavaScript model. The study follows the Pemodelan Simulasi report (ITS, 2026).

## Experiments and reported results

| Experiment | Key measures from the report |
| --- | --- |
| Single-server queue | Mean waiting time 1.38 minutes; utilization 71% |
| Able–Baker call center | Mean caller delay 0.84 minutes; Able utilization 90%, Baker utilization 77% |
| Inventory policy (10, 5) | Mean ending stock 2.16 units |
| Inventory policy (20, 8) | Mean ending stock 6.44 units |
| Inventory policy (75, 15) | Mean ending stock 20.96 units |

The queue models simulate 200 customers or callers per trial. The inventory model follows a 25-day review horizon and also evaluates shortages and fill rate. The workbook distinguishes reported results from independently reproduced measurements; assumptions and distributions are documented in [`docs/method.md`](docs/method.md).

## Deliverables

- `outputs/Queueing-Inventory-Simulation.xlsx`: formula-driven one-trial models, summary, input distributions and replication results. Open in Microsoft Excel.
- `src/simulate.mjs`: reproducible independent model and experiment runner (Node.js, no external dependencies).
- `data/*.csv`: 250 single-server replications, 200 dual-server replications, 250 common-seed replications per inventory policy.
- `docs/method.md`: assumptions and comparison with original report.

Run `node src/simulate.mjs` to regenerate the CSVs. The spreadsheet includes a representative trial using deterministic random inputs and independently calculated replication snapshots. To compare inventory policies in the individual-trial sheet, change the highlighted M and N settings. The replication outputs are snapshots; regenerate the CSVs to rerun the experiment.

The original Excel session data were not recovered. The report's distributions, experiment lengths and policies were used to create a new reproducible model with a seeded generator. Differences from the original reported measurements are expected.

## Academic attribution

Ary Pasya Fernanda and Muhammad Hilbran Akmal Abrar. The downloadable workbook is a reproducible implementation based on the report.
