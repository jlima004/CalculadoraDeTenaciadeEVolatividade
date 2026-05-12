You are a senior backend engineer and data scientist.

Build a **production-ready engine for calculating TENACITY and VOLATILITY** for fragrance materials using Node.js + TypeScript.

This engine must be deterministic, scalable, and plug directly into an enriched dataset containing molecular + physchem data (already integrated from PubChem).

---

# 🎯 OBJECTIVE

Implement a module that:

1. Computes:

   * `volatility_score` (0–1)
   * `tenacity_score` (0–1)
2. Uses molecular + physchem features
3. Handles missing data gracefully
4. Is production-ready (typed, modular, testable)
`
---

# 📁 STRUCTURE

```txt id="z6w2km"
/src
  ├── engine/
  │     ├── volatility.ts
  │     ├── tenacity.ts
  │     ├── normalization.ts
  │     ├── weights.ts
  │     └── index.ts
  ├── types.ts
  ├── utils.ts
  └── tests/
        engine.test.ts
```

---

# 🧩 INPUT TYPE

```ts id="r1c5xw"
type MaterialInput = {
  physchem?: {
    molecular_weight?: number
    vapor_pressure?: string | number
  }
  molecular?: {
    xlogp?: number
    rotatable_bonds?: number
    tpsa?: number
  }
}
```

---

# 🧠 CORE IDEA

We approximate:

```txt id="1pj4lz"
VOLATILITY = evaporation tendency
TENACITY   = persistence / fixation
```

---

# ⚙️ STEP 1 — NORMALIZATION HELPERS

Create reusable normalization:

```ts id="y9u0pt"
normalize(value, min, max) => number between 0–1
```

Clamp:

```ts id="d9h7o1"
if (value < min) return 0
if (value > max) return 1
```

---

## Suggested Ranges

```ts id="n5w0bd"
MW: 50 → 400
XLOGP: -2 → 8
TPSA: 0 → 150
ROTATABLE: 0 → 15
VAPOR_PRESSURE: log scale
```

---

# 🌫️ VOLATILITY ENGINE

## Formula

```ts id="b2pq7r"
volatility =
  w1 * vapor_pressure_norm +
  w2 * (1 - molecular_weight_norm) +
  w3 * (1 - xlogp_norm)
```

---

## Default Weights

```ts id="2yhzql"
w1 = 0.5
w2 = 0.3
w3 = 0.2
```

---

## Vapor Pressure Handling (IMPORTANT)

* If numeric → use directly
* If string → parse number
* Apply log transform:

```ts id="fxvx2p"
vp_log = log10(vp + 1e-6)
```

Then normalize.

---

## Fallback Logic

If missing vapor pressure:

```ts id="d4y2h6"
use molecular_weight + xlogp only
adjust weights proportionally
```

---

# 🧱 TENACITY ENGINE

## Formula

```ts id="0u2l5f"
tenacity =
  w1 * xlogp_norm +
  w2 * molecular_weight_norm +
  w3 * (1 - rotatable_bonds_norm)
```

---

## Default Weights

```ts id="3e6vrs"
w1 = 0.4
w2 = 0.4
w3 = 0.2
```

---

## Optional Enhancement

Include TPSA penalty:

```ts id="4j0jcf"
tenacity -= 0.1 * tpsa_norm
```

Clamp final value to [0,1]

---

# 🧠 EDGE CASES

## Missing data

* Ignore missing features
* Rebalance weights dynamically

---

## Invalid numbers

* NaN → ignore
* negative vapor pressure → discard

---

# ⚙️ FINAL OUTPUT

```ts id="9b9q5k"
type EngineOutput = {
  volatility_score: number // 0–1
  tenacity_score: number   // 0–1
}
```

---

# 🧠 IMPLEMENTATION RULES

* Pure functions only
* No mutation
* Strong typing
* Small composable functions

---

# 🧪 TEST CASES

Include:

1. Light molecule (e.g. limonene)
2. Heavy molecule (e.g. musk)
3. Missing vapor pressure
4. Extreme values

---

# ⚡ PERFORMANCE

* O(1) per material
* Vectorizable for batch processing

---

# 🧠 EXTENSIBILITY

Allow configurable weights:

```ts id="kdpbxf"
calculateVolatility(input, customWeights?)
calculateTenacity(input, customWeights?)
```

---

# 🚀 BONUS

Add classification:

```ts id="tf5gk0"
if volatility > 0.7 → TOP NOTE
if 0.3–0.7 → HEART
if < 0.3 → BASE
```

---

# ❗ CONSTRAINTS

* Do NOT hardcode dataset-specific values
* Do NOT assume all fields exist
* Always return valid [0–1]

---

# 🎯 FINAL GOAL

Deliver a **reliable scoring engine** that:

* approximates real perfumery behavior
* is stable in production
* powers:

  * note classification
  * accord generation
  * recommendation systems

---
