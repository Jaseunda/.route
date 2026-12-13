/*
 * ============================================================
 *  EDIT THIS FILE ONLY.
 * ============================================================
 *
 *  key   -> the short path (the part after /route/)
 *  value -> the long URL people should be sent to
 *
 *  ""  means the bare link itself, e.g.
 *        https://jaseunda.github.io/.route/
 *
 *  Any other key becomes its own short link, e.g.
 *        "ig"       -> https://jaseunda.github.io/.route/ig
 *        "telegram" -> https://jaseunda.github.io/.route/telegram
 *
 *  Rules:
 *   - keys are lowercase, no spaces, no slashes
 *   - values must start with https:// (or http://)
 *   - delete a line to remove that short link
 */
window.REDIRECTS = {
  // The main link — visiting the base URL redirects here.
  "": "https://example.com/put-your-long-url-here",

  // Extra short links (optional, add as many as you want).
  // "instagram": "https://instagram.com/yourname",
  // "youtube":   "https://youtube.com/@yourname",
  // "discord":   "https://discord.gg/invitecode",
};
