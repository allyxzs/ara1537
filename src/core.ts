// ARA 1537 Insurance Claim Planner — core logic, zero dependencies.
export interface Evidence { label: string; required: boolean; done: boolean }
export interface ClaimInput {
  referenceDate: string; incidentDate: string; filingWindowDays: number;
  claimed: number; approved: number; evidence: Evidence[];
}
export interface Summary {
  headline: string; status: string;
  metrics: { label: string; value: string }[];
  rows: { name: string; detail: string; status: string; value: number }[];
  actions: string[];
}
export const DEMO: ClaimInput = {
  "referenceDate": "2026-12-18",
  "incidentDate": "2026-11-28",
  "filingWindowDays": 30,
  "claimed": 18400,
  "approved": 12900,
  "evidence": [
    {
      "label": "Police / incident report",
      "required": true,
      "done": true
    },
    {
      "label": "Photos of the damage",
      "required": true,
      "done": true
    },
    {
      "label": "Repair estimates (2)",
      "required": true,
      "done": false
    },
    {
      "label": "Medical receipts",
      "required": true,
      "done": false
    },
    {
      "label": "Witness contacts",
      "required": false,
      "done": true
    },
    {
      "label": "Tow invoice",
      "required": false,
      "done": false
    }
  ]
};
const DAY = 86400000;
function parseDate(s: string): number {
  const t = Date.parse(s + "T00:00:00Z");
  if (Number.isNaN(t)) throw new Error("date must be YYYY-MM-DD: " + s);
  return t;
}
export function analyze(input: ClaimInput): Summary {
  if (!input.evidence?.length) throw new Error("no evidence items");
  if (input.claimed < 0 || input.approved < 0) throw new Error("amounts must be >= 0");
  const ref = parseDate(input.referenceDate), inc = parseDate(input.incidentDate);
  const window = input.filingWindowDays > 0 ? input.filingWindowDays : 30;
  const deadline = new Date(inc + window * DAY);
  const daysLeft = Math.round((deadline.getTime() - ref) / DAY);
  let reqTotal = 0, reqDone = 0, done = 0;
  const rows = input.evidence.map((e) => {
    if (!e.label) throw new Error("evidence label required");
    if (e.done) done++;
    if (e.required) { reqTotal++; if (e.done) reqDone++; }
    return { name: e.label, detail: e.required ? "required evidence" : "optional evidence",
      status: e.done ? "done" : e.required ? "missing" : "pending", value: e.done ? 1 : 0 };
  }).sort((x, y) => (x.status === "missing" ? 0 : 1) - (y.status === "missing" ? 0 : 1));
  const pct = reqTotal ? Math.round((reqDone * 100) / reqTotal) : 100;
  const gap = Math.max(0, input.claimed - input.approved);
  const coverage = input.claimed > 0 ? Math.round((input.approved * 100) / input.claimed) : 0;
  const status = daysLeft < 0 ? "overdue" : pct === 100 ? "complete" : daysLeft <= 7 ? "urgent" : "in_progress";
  const actions = ["gather_missing", "file_before_deadline", "keep_copies", "ask_written"];
  if (gap > 0) actions.push("appeal_gap");
  return {
    headline: pct + "%", status,
    metrics: [
      { label: "Required evidence", value: reqDone + "/" + reqTotal },
      { label: "All evidence", value: done + "/" + input.evidence.length },
      { label: "Filing deadline", value: deadline.toISOString().slice(0, 10) },
      { label: "Days left", value: String(daysLeft) },
      { label: "Claimed", value: input.claimed.toFixed(2) },
      { label: "Approved", value: input.approved.toFixed(2) },
      { label: "Gap", value: gap.toFixed(2) + " (" + coverage + "% covered)" },
    ],
    rows, actions,
  };
}
export function chartSvg(s: Summary): string {
  const h = 90 + s.rows.length * 34;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}"><rect width="760" height="${h}" rx="24" fill="#0a0f16"/>`;
  out += `<text x="32" y="44" font-family="sans-serif" font-size="24" font-weight="bold" fill="#eef4fb">ARA 1537 — ${s.headline}</text>`;
  s.rows.forEach((r, i) => {
    const y = 70 + i * 34;
    out += `<text x="32" y="${y + 16}" font-family="sans-serif" font-size="14" fill="#b9c9da">${r.name.slice(0, 38)}</text>`;
    out += `<rect x="330" y="${y}" width="${380 * r.value}" height="18" rx="9" fill="#60a5fa"/>`;
  });
  return out + "</svg>\n";
}
