# EduxPassiveVol

**Platform:** NinjaTrader 8 (NinjaScript/C#)  
**Type:** Personal AI-assisted indicator prototype

## Problem

Display the price level with the highest aggregated volume within a chart bar in a compact form, while keeping uncertain classifications distinguishable.

## Design

- Accumulate volume by price level within each bar.
- Identify the bar's volume point of control (POC).
- Display a line at the selected level, with color reflecting available buy/sell aggression information.
- Use neutral coloring when historical aggressor classification is unavailable.

## Engineering considerations

Price levels should be represented at instrument tick precision. A POC tie needs a deterministic rule; missing historical bid/ask data must not be interpreted as genuine aggression.

See the repository's standalone volume aggregation example for an illustrative, testable version of the aggregation idea.
