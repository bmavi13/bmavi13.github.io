# Compression ratio and net power

The [advanced Brayton cycle study](https://bhavkirat-mavi.github.io/bmavi13.github.io/projects/brayton-cycle.html) compared a two-stage cycle with ideal components against a model with compressor and turbine losses. Both configurations included intercooling, reheat, and regeneration.

## How the two cases differ

At a compression ratio of 3, the non-ideal model produced **1,908.79 kW**. Raising the ratio to 12 increased ideal net power by **1,752.15 kW**, while non-ideal net power fell by **1,025.72 kW**. Selecting a ratio based on ideal output alone would have favoured a different operating point.

These comparisons apply to the five sampled ratios. The highest sampled value does not establish an optimum between points or outside the modelled range.

## Reproduce the comparison

Run the following command from the repository root with Python 3.8 or later. The script uses only the standard library.

```sh
python3 analysis/brayton/compare.py
```

[compare.py](compare.py) reads [net-power.csv](net-power.csv), subtracts non-ideal power from ideal power at each ratio, and identifies the largest sampled output for each case. This supplementary calculation uses rounded results from the original Excel simulation.

## Source

*Modeling, Analysis and Numerical Simulation of an Advanced Brayton Cycle*, Lakehead University, EMEC 3436, Group 16, 2025, Graph 1, p. 25. The CSV transcribes the ten power labels from the graph. The report labels the vertical axis “Net Work (kW)”. This comparison uses “net power” because the values are rates of work.

<img src="../../assets/images/brayton/net-work.png" alt="Graph 1 shows ideal power peaking at a compression ratio of 12 and non-ideal power decreasing from ratio 3 to 15." width="470">
