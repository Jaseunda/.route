/*
 * ============================================================
 *  EDIT THIS FILE ONLY.
 * ============================================================
 *
 *  TWO MODES WORK AT THE SAME TIME:
 *
 *  1) PASSTHROUGH (default) — whatever path comes after /route/
 *     is appended to the base URL below.
 *
 *        /route/            -> https://notapublicfigureanymore.com
 *        /route/lmr         -> https://notapublicfigureanymore.com/lmr
 *        /route/blog/post   -> https://notapublicfigureanymore.com/blog/post
 *        /route/lmr?x=1     -> https://notapublicfigureanymore.com/lmr?x=1
 *
 *  2) ALIASES (optional) — a fixed key in REDIRECTS wins over
 *     passthrough, so you can send a short name somewhere else.
 *
 *        "ig" -> https://instagram.com/yourname
 *
 *  Rules for REDIRECTS keys: lowercase, no leading slash.
 *  Delete a line to remove an alias.
 */
window.REDIRECTS = {
  // The base link — visiting /route/ itself redirects here.
  "": "https://notapublicfigureanymore.com",

  // Optional aliases (these override passthrough for the same name).
  "localmodels": "https://notapublicfigureanymore.com/lmr",
  "learningmachine": "https://notapublicfigureanymore.com/lmr",
  // "ig": "https://instagram.com/yourname",
  // "yt": "https://youtube.com/@yourname",
};

/*
 * Unknown paths get appended to this URL.
 * Set to "" (empty string) to disable passthrough and show
 * "Link not found" for unknown names instead.
 */
window.PASSTHROUGH = "https://notapublicfigureanymore.com";
