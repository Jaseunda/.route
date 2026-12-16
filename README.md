# .route

Tiny static redirect router with automatic primary-to-fallback failover. One file to edit: **`config.js`**.

## How it behaves

Visitors are routed to **`sodafries.cv`** first when healthy (`/api/health` returns `200 OK`), and automatically fall back to **`notapublicfigureanymore.com`** if `sodafries.cv` is unreachable or unhealthy.

| Visit | Goes to (primary healthy) | Fallback (if primary unavailable) |
| --- | --- | --- |
| `https://jaseunda.github.io/.route/` | `https://sodafries.cv/` | `https://notapublicfigureanymore.com/` |
| `https://jaseunda.github.io/.route/lmr` | `https://sodafries.cv/lmr` | `https://notapublicfigureanymore.com/lmr` |
| `https://jaseunda.github.io/.route/localmodels` | `https://sodafries.cv/lmr` | `https://notapublicfigureanymore.com/lmr` |
| `https://jaseunda.github.io/.route/lmr?x=1#top` | `https://sodafries.cv/lmr?x=1#top` | `https://notapublicfigureanymore.com/lmr?x=1#top` |

Query strings and `#anchors` are preserved across both primary and fallback routes.

## Aliases

Add an alias in `config.js` — it wins over passthrough:

- **Relative paths** (e.g. `"/lmr"`) automatically use primary-to-fallback failover.
- **Full URLs** (e.g. `"https://instagram.com/yourname"`) redirect directly.

## Setup (already done)

Settings → **Pages** → Deploy from a branch → `main` → `/` (root).
