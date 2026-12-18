# Edux Trading Technology

Personal trading-technology portfolio owned by Eduardo Pérez Peñaranda.

This repository documents selected platform-specific projects and illustrates the engineering principles behind them. My background is enterprise software engineering and technical leadership; my independent trading experience informs the product requirements, usability and validation workflows.

## Project case studies

| Project | Platform | Focus |
| --- | --- | --- |
| [Edux BigTrades](projects/big-trades.md) | NinjaTrader 8 | Event filtering and trade visualization |
| [EduxPassiveVol](projects/passive-volume.md) | NinjaTrader 8 | Volume aggregation and point-of-control display |
| [Edux BigTradesCFD](projects/big-trades-cfd.md) | MetaTrader | Feed-aware volume visualization |
| [EduxTradeManager](projects/trade-manager.md) | MetaTrader 5 | Rule-based management of manually opened trades |

## Engineering sample

A small, platform-independent **JavaScript volume aggregation example** is included in `examples/`. It was created as an illustrative, AI-assisted companion for this public portfolio; it is not extracted from the private indicator implementation. It uses synthetic events, assumes aggressor-side classification is provided upstream, and does not connect to a broker or execute orders.

Run the included tests using Node.js (20 or later):

```sh
node --test examples/volume-by-price.test.mjs
```

## Validation approach

- Validate event classification and price-level aggregation with deterministic synthetic data.
- Compare real-time and replay behaviour on the relevant trading platform.
- Check settings, chart rendering and handling of missing or incomplete market data.
- For position-management tools, verify logic in simulation before considering real execution.

## Scope

The full indicator implementations, trading strategies, proprietary parameters and any client-owned code are not published in this repository. The case studies document personal prototypes, not independently audited production systems or investment performance.
