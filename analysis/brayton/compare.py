"""Compare the sampled net power values in Graph 1 of the EMEC 3436 report."""

import csv
from decimal import Decimal
from pathlib import Path


def compare(path):
    with path.open(encoding="utf-8", newline="") as source:
        rows = sorted(
            (int(row["compression_ratio"]), Decimal(row["ideal_kw"]), Decimal(row["non_ideal_kw"]))
            for row in csv.DictReader(source)
        )

    print("Ratio     Ideal (kW)    Non-ideal (kW)    Difference (kW)")
    for ratio, ideal, non_ideal in rows:
        print(f"{ratio:>5} {ideal:>14,.2f} {non_ideal:>17,.2f} {ideal - non_ideal:>18,.2f}")

    print("\nHighest net power among the sampled ratios")
    for column, label in [(1, "Ideal"), (2, "Non-ideal")]:
        peak = max(rows, key=lambda row: row[column])
        print(f"{label} cycle: {peak[column]:,.2f} kW at a compression ratio of {peak[0]}")


if __name__ == "__main__":
    compare(Path(__file__).with_name("net-power.csv"))
