# Edux BigTradesCFD

**Platform:** MetaTrader (MQL)  
**Type:** Personal AI-assisted indicator prototype

## Problem

Bring an intuitive volume-activity visualization to CFD charts with configurable markers and thresholds.

## Design

- Consume the market-event and volume fields available through the broker's MetaTrader feed.
- Display configurable bubble markers to highlight activity.
- Support testing across different chart timeframes and review feed-dependent behavior.

## Important data distinction

CFD volume fields depend on the broker and data feed and may represent tick activity rather than centralized exchange transaction volume. The display must not imply that actual exchange-wide contracts or aggressor-side data are available if the feed does not supply them.

## Validation

Review live updates, parameter changes, chart performance and visual consistency with feed availability. No performance guarantee is implied.
