# EduxTradeManager

**Platform:** MetaTrader 5 (MQL5)  
**Type:** Personal AI-assisted expert advisor prototype

## Problem

Make the exit-management process for manually opened positions more consistent, reducing the need for discretionary intervention after entry.

## Design

- Observe manually opened positions.
- Apply configurable exit-management rules, including a moving-average-based option or a manually specified take-profit target.
- Keep position handling separate from the decision to enter a trade.

## Engineering considerations

A practical implementation must handle position identity, broker execution constraints, order state, price precision, missing data and unexpected errors. Rule evaluation, order submission and logging need clear separation.

## Validation

Exercise the exit logic on a demo account with controlled market scenarios and verify position state and expected exit behaviour. This public case study does not contain trading thresholds or execution code.
