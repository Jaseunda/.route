/*
 * ============================================================
 *  EDIT THIS FILE ONLY.
 * ============================================================
 *
 *  PRIMARY + FALLBACK FAILOVER:
 *  Visitors are checked against DOMAINS in order. The first
 *  healthy domain (200 OK on HEALTH_PATH) wins; if it is down
 *  or unreachable, traffic automatically falls back to the next.
 *
 *  TWO MODES WORK AT THE SAME TIME:
 *
 *  1) PASSTHROUGH (default) — whatever path comes after /.route/
 *     is appended to the active healthy domain:
 *
 *        /.route/            -> https://sodafries.cv/
 *        /.route/lmr         -> https://sodafries.cv/lmr
 *        /.route/lmr?x=1#top -> https://sodafries.cv/lmr?x=1#top
 *        (falls back to https://notapublicfigureanymore.com/... if unavailable)
 *
 *  2) ALIASES (optional) — a fixed key in REDIRECTS wins over
 *     passthrough:
 *       - Relative path ("/lmr") uses the active healthy domain.
 *       - Full URL ("https://...") redirects directly.
 *
 *  Rules for REDIRECTS keys: lowercase, no leading slash.
 *  Delete a line to remove an alias.
 */
window.DOMAINS = [
  "https://sodafries.cv",
  "https://notapublicfigureanymore.com",
];

// Lightweight CORS-enabled health endpoint probed before redirecting.
window.HEALTH_PATH = "/api/health";
window.HEALTH_TIMEOUT_MS = 2000;

window.REDIRECTS = {
  // Base link — visiting /.route/ itself goes to the active healthy domain root.
  "": "/",

  // Optional aliases (relative paths automatically follow primary/fallback failover).
  "localmodels": "/lmr",
  "learningmachine": "/lmr",
  // "ig": "https://instagram.com/yourname",
  // "yt": "https://youtube.com/@yourname",
};

/*
 * Enable passthrough for unknown paths (appended to the active healthy domain).
 * Set to false or "" to show "Link not found" for unknown names instead.
 */
window.PASSTHROUGH = true;
