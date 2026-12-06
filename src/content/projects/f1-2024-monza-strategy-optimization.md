---
title: "2024 Italian Grand Prix Pit Strategy Optimization"
subtitle: "Using regression modeling and calculus optimization to determine Charles Leclerc's optimal 1-stop pit window at Monza."
track: "ai"
date: "2024"
role: "Independent Research & Quantitative Modeling"
tags:
  - "Regression Modeling"
  - "Optimization"
  - "Statistical Analysis"
  - "F1 Telemetry"
resources:
  - label: "Full Research Paper (PDF)"
    url: "/docs/f1-2024-monza-strategy.pdf"
    type: "PDF"
---

## Overview

At the **2024 Formula 1 Italian Grand Prix (Monza)**, Scuderia Ferrari’s Charles Leclerc pulled off a dramatic home victory over the faster McLaren cars of Lando Norris and Oscar Piastri by executing a **one-stop strategy** against McLaren’s two-stop approach.

This study applies **regression modeling** and **integral calculus optimization** to weekend telemetry data (sourced from Tracing Insights, Pirelli compound estimates, and FIA Race Director notes) to calculate the mathematically optimal pit-stop lap across the 53-lap race.

---

## Methodology

### 1. Modeling Fuel-Load Pace Gain: `F(x)`

As an F1 car burns fuel over a race, it becomes lighter and faster. Because engine fuel-flow rates are strictly regulated across teams, Lando Norris’s consecutive hard-tire stints (Laps 16–32 and Laps 34–53) provided a controlled benchmark on the same compound.

Fitting a linear regression to Norris’s lap times against race lap `x` yielded:

```text
F(x) = -0.0585x
```

On average, decreasing fuel load improved lap time by **0.0585 seconds per lap**.

### 2. Medium Tire Degradation: `M(x)`

Using Charles Leclerc’s Free Practice 1 (FP1) and Free Practice 2 (FP2) medium-compound runs (C4), two 4th-degree polynomial regression models were fitted to capture tire warm-up and degradation over tire age `x`:

* **FP1:** `p1m(x) = 101 - 7.79x + 1.14x² - 0.0613x³ + 0.00104x⁴`
* **FP2:** `p2m(x) = 92.1 - 4.84x + 0.854x² - 0.0553x³ + 0.00118x⁴`

Averaging both sessions produced the generalized medium-tire pace model:

```text
M(x) = 96.55 - 6.315x + 0.997x² - 0.0583x³ + 0.00111x⁴
```

### 3. Hard Tire Degradation: `H(x)`

Because Ferrari did not run the hard compound (C3) during practice, `H(x)` was derived from `M(x)` using Pirelli’s compound benchmarks (approximately **2× the durability** and **+1.5 seconds/lap slower**):

```text
H(x) = M(0.5x) + 1.5
H(x) = 98.05 - 3.1575x + 0.24925x² - 0.0072875x³ + 0.000069375x⁴
```

### 4. Combined Pace & Integral Optimization

Combining tire degradation with fuel-burn improvement gave compound-specific lap-time functions:

* `L_M(x) = M(x) + F(x)`
* `L_H(x) = H(x) + F(x)`

Total race time `T(p)` for a 53-lap race with a **25-second pit-stop loss** on lap `p` was formulated as the sum of two definite integrals (tested for both **Medium → Hard** and **Hard → Medium**):

```text
T(p) = ∫[0 to p-1] L_M(x) dx + 25 + ∫[p to 53] L_H(x) dx
```

Applying the **Fundamental Theorem of Calculus** and setting `T'(p) = 0` to find the minimum:

```text
T'(p) = L_M(p - 1) - L_H(p) = 0
L_M(p - 1) = L_H(p)
p ≈ 15
```

---

## Results & Real-World Validation

| Strategy Tested | Modeled Optimal Pit Lap | Actual Race Execution |
|---|---|---|
| Medium → Hard (1-Stop) | **Lap 15** | **Lap 15** (Leclerc P1, 1:14:40) |
| Hard → Medium (1-Stop) | **Lap 15** | N/A |

Both compound orders converged on **Lap 15**, the exact lap Charles Leclerc pitted from Medium to Hard tires to win the 2024 Italian Grand Prix.

---

## Key Limitations Evaluated

* **Polynomial Extrapolation Error:** While local optimization accurately identified Lap 15 within the observed practice window (~20 laps), extrapolating a 4th-degree polynomial across a 38-lap second stint caused the curve to diverge sharply, inflating the predicted total race time (~23,000s / ~6 hrs vs. the actual 1:14:40).
* **Dirty Air & Traffic:** Turbulent wake behind rival cars reduces downforce and braking efficiency, which is why real pit walls optimize around a flexible *pit window* rather than a single fixed lap.
* **Human & Track Variance:** Wheel-to-wheel battles, track evolution, and driver tire-management adjustments introduce non-linear variance that purely deterministic models cannot capture.
