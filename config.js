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
 *  TARGET SYNTAX IN REDIRECTS:
 *    - "/path"         -> https://<activeDomain>/path
 *    - "@sub/path"     -> https://<sub>.<activeDomain>/path
 *                         (e.g. "@aras/donate" -> https://aras.sodafries.cv/donate,
 *                          fallback https://aras.notapublicfigureanymore.com/donate)
 *    - "https://..."   -> direct external redirect
 *
 *  Rules for REDIRECTS keys: lowercase, no leading slash.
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

  // ARAS / ARAS Light routes (all follow sodafries.cv -> notapublicfigureanymore.com failover)
  "aras": "@aras/",
  "aras-light": "@aras/",
  "donate": "@aras/donate",
  "aras-donate": "@aras/donate",
  "eula": "@aras/EULA",
  "aras-eula": "@aras/EULA",
  "support": "@aras/support",
  "oom": "@aras/support/oom",

  // LMR aliases
  "localmodels": "/lmr",
  "learningmachine": "/lmr",

  // Ecosystem subdomains
  "spaces": "@spaces/",
  "arr": "@arr/",
  "labs": "@labs/",
  "dl": "@dl/",
  "cloud": "@cloud/",
};

/*
 * Subpath prefixes that route to a subdomain automatically:
 * e.g. /.route/aras/donate -> https://aras.<activeDomain>/donate
 *      /.route/support/oom -> https://aras.<activeDomain>/support/oom
 */
window.SUBDOMAIN_PREFIXES = {
  "aras": "aras",
  "support": { sub: "aras", keepPrefix: true },
  "spaces": "spaces",
  "arr": "arr",
  "labs": "labs",
  "dl": "dl",
  "cloud": "cloud",
};

/*
 * Enable passthrough for unknown paths (appended to the active healthy domain).
 * Set to false or "" to show "Link not found" for unknown names instead.
 */
window.PASSTHROUGH = true;
