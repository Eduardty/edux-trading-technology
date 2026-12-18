# Edux BigTrades

**Platform:** NinjaTrader 8 (NinjaScript/C#)  
**Type:** Personal AI-assisted indicator prototype

## Problem

A high-frequency chart can make it difficult to identify and review large aggressive trades among ordinary prints.

## Design

- Process incoming market trade events and distinguish buying/selling aggression where the data supports it.
- Apply configurable minimum-size filtering and clustering.
- Render size-scaled visual markers with configurable colors.
- Evaluate the behaviour on different chart intervals, including short-duration NQ/MNQ charts.

## Engineering considerations

Data-feed availability, aggressor classification, aggregation windows, chart redraw overhead and the difference between historical and real-time events all influence the result.

## Validation

Compare marker timing and counts against recorded events or a trusted reference in market replay; vary thresholds and chart intervals. This public description is not a claim of measured latency or trading profitability.
