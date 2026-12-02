# Method

Source: *Tugas 2 Pemodelan Simulasi: Single Channel, Multi Channel, dan Inventory*, ITS (2026), pages 1–5.

- Single server: 200 customers per run; 250 independent replications. First arrival at time zero, subsequent interarrival minutes uniform discrete 1–8. Service time distribution 1–6 minutes with probabilities 0.10, 0.20, 0.30, 0.25, 0.10, 0.05. FCFS. Utilization is total busy time divided by last completion time, and average queue length is cumulative waiting time divided by that horizon.
- Able-Baker: 200 callers per run; 200 independent replications. Interarrival times 1–4 minutes with probabilities 0.25, 0.40, 0.20, 0.15. Able service times 2–5 with probabilities 0.30, 0.28, 0.25, 0.17; Baker 3–6 with probabilities 0.35, 0.25, 0.20, 0.20. Assign Able when both idle, otherwise the earliest available server. FCFS.
- Inventory: 25 days per run, demand 0–4 units with probabilities 0.10, 0.25, 0.35, 0.21, 0.09; lead time 1–3 days with probabilities 0.60, 0.30, 0.10. Initial stock 3 units, initial order quantity 8 units, arrives on day 2. Lost-sales model (no backorder). Orders placed at the end of each review period, target inventory M, only when no prior order remains outstanding. Each policy uses the same random-seed sequence for fair comparisons.

The original report records average single-server wait 1.38 minutes, utilization 0.71, dual-server caller delay 0.84 minutes and utilization 0.90/0.77, plus ending inventory 2.16, 6.44 and 20.96 for (10,5), (20,8), (75,15) respectively. The workbook distinguishes these reported results from independently reconstructed values. The exponential queueing formulas in the report are comparison benchmarks, not exact predictions for these discrete input distributions.

Do not choose an inventory policy solely from low ending inventory: consider average shortage and fill rate as well as holding costs, which are not provided.
