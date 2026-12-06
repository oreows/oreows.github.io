---
title: "Norwegian Cruise Line Holdings (NYSE: NCLH) — Long Equity Pitch"
subtitle: "Citadel Stock Pitch Competition submission combining a 3-scenario operating & covenant model with a 100,000-path Monte Carlo and GBM options backtest."
track: "economics"
date: "Oct 2026"
role: "Equity Research & Quantitative Modeling (Team ArkhamKnights)"
tags:
  - "Equity Valuation"
  - "Financial Modeling"
  - "Monte Carlo"
  - "GBM"
  - "Excel"
  - "Python"
resources:
  - label: "Full Stock Pitch Memo (PDF)"
    url: "/docs/nclh-citadel-stock-pitch.pdf"
    type: "PDF"
  - label: "5-Year Operating & Valuation Model (XLSX)"
    url: "/docs/nclh-valuation-model.xlsx"
    type: "Dataset"
  - label: "Monte Carlo & GBM Codebase"
    url: "https://github.com/tandonlurk/ArkhamKnights"
    type: "GitHub"
---

## Investment Thesis

We recommended a **12-month LONG position in Norwegian Cruise Line Holdings (NYSE: NCLH)** at **$15.14/share** (`$6.95B` market cap, `$21.8B` EV) with a probability-weighted price target of **$18.94 (+25.1% upside)**.

At entry, the market anchored NCLH to a distressed **8.7x 2026E EV/EBITDA** (trading near CCL at 8.0x vs. RCL at 12.4x, with **20.7% short interest**), conflating peak leverage (`5.3x` as of 6/30/26) with permanent demand decay. Our variant view rested on three catalysts:

1. **Idiosyncratic Error, Not Systemic Decay:** Core Norwegian brand execution missteps (84% of berths) obscured resilient pricing power across NCLH's premium luxury brands, **Oceania and Regent** (16% of capacity).
2. **De-Risked Earnings Floor:** FY26 guidance (`$2.50B` Adj. EBITDA) established a conservative trough—validated by a `$34M` Q2 EBITDA beat and an upwardly revised Q3 revenue guide above `$874M`.
3. **Near-Term Self-Help Pulls Forward Deleveraging:** Execution of **$225M in structural cost savings** by the activist-backed board stabilizes near-term EBITDA and forces the market to pull forward NCLH's **$1B+ post-FY28 capex cliff** and FCF inflection.

---

## 3-Scenario Valuation & Liquidity Model

We built a full 2026E–2030E operating model (`capacity days × net yield − NCC ex-fuel − hedged fuel`), peer comps (`RCL`, `CCL`, `VIK`), exchangeable-note dilution schedule, and a covenant liquidity runway against NCLH's **$200M minimum free liquidity covenant**.

Target multiples were anchored to the **RCL/CCL forward FY2 EV/EBITDA average (8.89x)** less a 0%–20% scenario discount, applied to **2028E Adj. EBITDA** net of **2027E net debt**:

| Scenario | Weight | 2028E Adj. EBITDA | Target EV/EBITDA | 2027E Net Debt | Lowest Covenant Headroom (thru '28) | 12-Month Target | Upside / (Downside) |
|:---|:---|:---|:---|:---|:---|:---|:---|
| **Bear** | 25% | $2,319M | 7.11x | $18.11B | -$1,033M (Funding Needed) | **$0.00** | -100.0% |
| **Base** | 30% | $3,052M | 8.44x | $17.50B | +$262M | **$17.67** | +16.7% |
| **Bull** | 45% | $3,518M | 8.89x | $17.03B | +$732M | **$30.30** | +100.2% |
| **Weighted** | **100%** | **$3,080M** | **8.40x** | **$17.44B** | — | **$18.94** | **+25.1%** |

### Price Target Bridge (`$15.14` → `$18.94`)
* **EBITDA Recovery (`$2.50B` → `$3.08B` weighted):** `+$10.76 / share`
* **Multiple Compression (`8.7x` → `8.4x` weighted):** `-$1.88 / share`
* **Net Debt Build (`$14.8B` → `$17.4B` through peak newbuild capex):** `-$5.61 / share`
* **Limited-Liability Bear Floor (`$0` equity floor):** `+$0.87 / share`
* **Share Count & Exchangeable Note Dilution:** `-$0.34 / share`

---

## Quantitative Stress-Testing (Monte Carlo & GBM)

Because a discrete 3-scenario model places a full 25% weight directly on a `$0` equity floor, we built a Python backtesting suite to verify whether discretization distorted our expected value:

* **100,000-Path Monte Carlo Simulation (MCS):** Sampled continuous distributions across net yield growth, NCC ex-fuel inflation, fuel prices, and exit multiples. The simulation produced an expected 12-month value of **$19.47** (landing within **$0.53** of our `$18.94` model target, with 18% of paths floored at `$0`).
* **Option-Implied GBM Comparison:** Calibrated a Geometric Brownian Motion (GBM) model to NCLH's **54% option-implied volatility** and compared our simulated payoff curve against the live options chain. The comparison confirmed our edge was concentrated in the recovery tail—with the trade still breaking even at a bull probability of only **~15%**.
