# Queueing and Inventory Simulation

Reconstruction of the Discrete-Event Simulation group assignment, ITS, 2026. The original report includes three spreadsheet-based experiments: a single-server queue, Able-Baker call center, and refrigerator inventory policy comparison.

## Deliverables

- `outputs/Queueing-Inventory-Simulation.xlsx`: formula-driven one-trial models, summary, input distributions and replication results. Open in Microsoft Excel.
- `src/simulate.mjs`: reproducible independent model and experiment runner (Node.js, no external dependencies).
- `data/*.csv`: 250 single-server replications, 200 dual-server replications, 250 common-seed replications per inventory policy.
- `docs/method.md`: assumptions and comparison with original report.

Run `node src/simulate.mjs` to regenerate the CSVs. The spreadsheet includes a representative trial using deterministic random inputs and independently calculated replication snapshots. To compare inventory policies in the individual-trial sheet, change the highlighted M and N settings. The replication outputs are snapshots; regenerate the CSVs to rerun the experiment.

The original Excel session data were not recovered. The report's distributions, experiment lengths and policies were used to create a new reproducible model with a seeded generator. Differences from the original reported measurements are expected.

## Contributors

Original academic project: Ary Pasya Fernanda and Muhammad Hilbran Akmal Abrar. This is a reconstruction from the report, not the originally submitted workbook.
