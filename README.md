# .route

Tiny static redirect page. One file to edit: **`config.js`**.

## How it behaves

The path after `/route/` is appended to your base URL:

| Visit | Goes to |
| --- | --- |
| `https://jaseunda.github.io/.route/` | `https://notapublicfigureanymore.com` |
| `https://jaseunda.github.io/.route/lmr` | `https://notapublicfigureanymore.com/lmr` |
| `https://jaseunda.github.io/.route/blog/hello` | `https://notapublicfigureanymore.com/blog/hello` |
| `https://jaseunda.github.io/.route/lmr?x=1#top` | `https://notapublicfigureanymore.com/lmr?x=1#top` |

Query strings and `#anchors` are carried over too.

## Send one name somewhere else (optional)

Add an alias in `config.js` — it wins over passthrough:

```js
window.REDIRECTS = {
  "": "https://notapublicfigureanymore.com",
  "ig": "https://instagram.com/yourname",
};
```

Now `/route/ig` opens Instagram instead of `notapublicfigureanymore.com/ig`.

## Turn passthrough off

Set `window.PASSTHROUGH = "";` in `config.js`. Unknown names then show a
"Link not found" card instead of being appended to the base URL.

## Setup (already done)

Settings → **Pages** → Deploy from a branch → `main` → `/` (root).

## Notes

- Unknown paths are served by `404.html` (GitHub Pages returns a 404 status,
  then the page redirects). Browsers follow it fine; link previews in chat apps
  may not.
- `config.js` is loaded with a cache-busting query, so edits go live
  immediately after the Pages build (~30s) without stale-cache surprises.
- Custom domain (e.g. `go.yourdomain.com`) is available under Pages settings.
