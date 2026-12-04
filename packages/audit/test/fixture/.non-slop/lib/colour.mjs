// Vendor counterexample. These strings are the instrument's own detection
// table and falsification fixtures, not a surface. axiom-audit must not
// report this file. The same bans in src/tells.html must still fail.
const NAMED = { white: "#ffffff", black: "#000000" };
const SLOP = ["#6366f1", "#667eea", "#f59e0b"];
const sample = "border-radius:8px; color:#fff; background:#000";
export function read() {
  try { return NAMED.white + SLOP.join(",") + sample; } catch {}
}
