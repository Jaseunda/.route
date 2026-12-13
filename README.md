# .route

Tiny static redirect page. One file to edit: **`config.js`**.

| Visit | Goes to |
| --- | --- |
| `https://jaseunda.github.io/.route/` | `REDIRECTS[""]` |
| `https://jaseunda.github.io/.route/ig` | `REDIRECTS["ig"]` |
| `https://jaseunda.github.io/.route/yt` | `REDIRECTS["yt"]` |

## Add or change a link

1. Open `config.js` on GitHub → pencil icon.
2. Add a line for each short link:

```js
window.REDIRECTS = {
  "": "https://example.com/my-long-url",
  "ig": "https://instagram.com/yourname",
  "yt": "https://youtube.com/@yourname",
};
```

3. Commit. GitHub Pages redeploys in ~30 seconds.

## Setup (one time)

Settings → **Pages** → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.

## Notes

- The short URL is the GitHub Pages address (`jaseunda.github.io/.route/...`). A `github.com/Jaseunda/.route` repo page can't redirect — GitHub owns that domain.
- Unknown paths are handled by `404.html`, which looks the name up in `config.js` and redirects. GitHub serves it with a 404 status before the redirect happens; browsers still follow it fine.
- Want the same short link on your own domain? Add a custom domain under Pages settings (e.g. `go.yourdomain.com`).
