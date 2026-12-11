// BTC Tomorrow: The Sharpest One-Line Call — Redo V2
//
// One sentence, one exact BTC/USD close call for tomorrow (12 Dec 2026),
// built from market structure measured at build time (11 Dec 2026, ~10:40 WIB).
//
// Market data baked in at build time (no network at runtime):
//   - BTC spot ~$46,870 (CoinGecko, 11 Dec 2026 00:23 UTC) / ~$47,100 Binance
//   - Swing high $51,100 (9 Dec 2026 daily high, Binance via Finnhub)
//   - Swing low  $46,397 (11 Dec 2026 intraday low, Binance via Finnhub)
//   - Catalyst: US spot Bitcoin ETFs took in $809M over three straight
//     sessions, 7-9 Dec 2026 (+$214M, +$418.2M, +$177.1M), the biggest
//     three-day run since October and the first inflow streak after
//     November's record $5.78B of outflows (TFTC / LC Insight, 10 Dec 2026).
//   - Context: the Fed hiked rates on 9 Dec 2026; BTC sold off ~6.8% in
//     24h into the low, so the call is a bounce, not a trend chase.
//
// Method: the call targets the 38.2% Fibonacci retracement of the
// $51,100 -> $46,397 slide, and it dies on an hourly close under the
// $46,397 low — a falsifiable invalidation, stated in the sentence itself.
import { mkdirSync, writeFileSync } from "node:fs";

// Swing measured at build time (USD, Binance spot).
const SWING_HIGH = 51100;
const SWING_LOW = 46397;
const FIB_LEVEL = 0.382;

// Exact close call: the 38.2% retracement of the slide.
const TARGET = Math.round(SWING_LOW + FIB_LEVEL * (SWING_HIGH - SWING_LOW));

// Falsifiable invalidation: the swing low itself.
const INVALIDATION = SWING_LOW;

const fmt = (n: number): string => "$" + n.toLocaleString("en-US");

// One sentence: exact close, single catalyst, direction, invalidation.
// Two concrete mechanisms: (1) the $809M three-day ETF inflow streak
// buying the dip, (2) the mean-reversion bounce to the 38.2% retracement.
const sentence =
  `BTC closes ${fmt(TARGET)} tomorrow as $809M of ETF inflows lifts it ` +
  `to the 38.2% retracement of the ${fmt(SWING_HIGH)}-${fmt(SWING_LOW)} ` +
  `slide; an hourly close under ${fmt(INVALIDATION)} kills it.`;

// The gate: 1 to 160 characters of UTF-8 text, not only whitespace.
if (sentence.length < 1 || sentence.length > 160) {
  throw new Error(`entry is ${sentence.length} chars, must be 1-160`);
}
if (!sentence.trim()) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, sentence, "utf8");
console.log(sentence);
console.log(`(${sentence.length} chars)`);
