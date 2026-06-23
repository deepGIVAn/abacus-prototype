import { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard, Inbox, Layers, FileText, ShieldCheck, PhoneCall,
  Banknote, CheckCircle2, AlertTriangle, Clock, ArrowRight, Sparkles,
  FileSpreadsheet, FileScan, FileType2, Lock, Send, Building2,
  ChevronRight, ChevronDown, Search, Bell, Settings,
  ShieldOff, Server, EyeOff, KeySquare
} from "lucide-react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip
} from "recharts";

/* ------------------------------------------------------------------ */
/*  Abacus Operations Intelligence — Microsoft Fluent light theme     */
/*  Back-office console prototype for an Abacus Capital discovery demo */
/* ------------------------------------------------------------------ */

const FX = "USD";

const HOLDINGS = [
  { name: "Singapore Govt Bonds 2031", entity: "Tan Holdings SFO", custodian: "DBS Private Bank", asset: "Fixed Income", ccy: "SGD", usd: 28.4 },
  { name: "US Treasury Note 2028", entity: "Wijaya Family Office", custodian: "UBS", asset: "Fixed Income", ccy: "USD", usd: 35.1 },
  { name: "Global Equity Sleeve", entity: "Wijaya Family Office", custodian: "UBS", asset: "Listed Equity", ccy: "USD", usd: 22.6 },
  { name: "SEA Equity Mandate", entity: "Tan Holdings SFO", custodian: "DBS Private Bank", asset: "Listed Equity", ccy: "SGD", usd: 18.9 },
  { name: "Energy PE Co-Investment", entity: "Surya Group", custodian: "Julius Baer", asset: "Private Markets", ccy: "USD", usd: 41.2 },
  { name: "Palm Estate (unlisted)", entity: "Surya Group", custodian: "Bank Mandiri", asset: "Private Markets", ccy: "IDR", usd: 33.7 },
  { name: "Jakarta Commercial RE", entity: "Surya Group", custodian: "Bank Mandiri", asset: "Real Estate", ccy: "IDR", usd: 26.5 },
  { name: "Singapore Prime Residential", entity: "Wijaya Family Office", custodian: "DBS Private Bank", asset: "Real Estate", ccy: "SGD", usd: 38.0 },
  { name: "EUR Investment-Grade Credit", entity: "Tan Holdings SFO", custodian: "Pictet", asset: "Fixed Income", ccy: "EUR", usd: 19.4 },
  { name: "Global Macro Fund", entity: "Wijaya Family Office", custodian: "Julius Baer", asset: "Private Markets", ccy: "USD", usd: 24.8 },
  { name: "Cash & Equivalents", entity: "Wijaya Family Office", custodian: "UBS", asset: "Cash", ccy: "USD", usd: 12.3 },
  { name: "Cash & Equivalents", entity: "Tan Holdings SFO", custodian: "DBS Private Bank", asset: "Cash", ccy: "SGD", usd: 9.1 },
  { name: "Cash & Equivalents", entity: "Surya Group", custodian: "Bank Mandiri", asset: "Cash", ccy: "IDR", usd: 6.7 },
  { name: "Energy Special Situations", entity: "Surya Group", custodian: "Julius Baer", asset: "Private Markets", ccy: "USD", usd: 29.5 },
  { name: "Asia REIT Sleeve", entity: "Wijaya Family Office", custodian: "Pictet", asset: "Listed Equity", ccy: "USD", usd: 14.2 },
  { name: "Tech Convertible Notes", entity: "Tan Holdings SFO", custodian: "UBS", asset: "Fixed Income", ccy: "USD", usd: 11.8 },
];

const STATEMENTS = [
  { id: 1, custodian: "DBS Private Bank", entity: "Tan Holdings SFO", format: "PDF", icon: FileText, lines: 6, status: "clean" },
  { id: 2, custodian: "UBS", entity: "Wijaya Family Office", format: "XLSX", icon: FileSpreadsheet, lines: 5, status: "clean" },
  { id: 3, custodian: "Julius Baer", entity: "Surya / Wijaya", format: "PDF", icon: FileText, lines: 3, status: "reconcile" },
  { id: 4, custodian: "Bank Mandiri", entity: "Surya Group", format: "Scan", icon: FileScan, lines: 3, status: "fx" },
  { id: 5, custodian: "Pictet", entity: "Tan / Wijaya", format: "PDF", icon: FileType2, lines: 2, status: "clean" },
];

const VIEW_LABELS = {
  overview: "Overview",
  intake: "Statement Intake",
  consolidated: "Consolidated Book",
  reporting: "Client Reporting",
  security: "Security & Compliance",
};

const SECURITY_PRINCIPLES = [
  {
    icon: ShieldOff,
    title: "Your data is never used to train AI",
    body: "All AI processing runs under an enterprise agreement with a contractual zero-training, zero-retention commitment — your data is read to perform a task, then immediately discarded.",
  },
  {
    icon: Server,
    title: "Data stays inside Abacus",
    body: "The system is deployed within Abacus's own secure cloud environment, hosted in a Singapore region. Client financial data never leaves your infrastructure.",
  },
  {
    icon: EyeOff,
    title: "Developers are walled off from live data",
    body: "Engineering teams build and maintain the system using synthetic data only. Access to real client data is segregated and role-restricted — builders cannot see client financials.",
  },
  {
    icon: KeySquare,
    title: "Anonymised before processing",
    body: "Sensitive identifiers — names, account numbers — are tokenised and masked before any processing, so individual clients are never identifiable within the system.",
  },
];

const SECURITY_FAQ = [
  {
    q: "Will our data be used to train the AI model?",
    a: "No. All AI is accessed through an enterprise API under a contractual agreement that prohibits training on your data and prohibits retention of it. Inputs and outputs are not stored by the AI provider and are not used to improve any model. This is a written commitment, not a configurable setting.",
  },
  {
    q: "Where is our data stored?",
    a: "Within Abacus's own cloud tenant, in a Singapore data-residency region. The application, the database and all client records sit inside your environment. The AI layer is a processing step, not a storage destination — it receives only what is needed for a specific task and returns a result.",
  },
  {
    q: "Can your developers or any third party see our client data?",
    a: "No. Development and maintenance are performed against synthetic data. Production data is protected by role-based access controls, and engineering roles are excluded from access to live client financials. Sensitive fields are tokenised, so even within the system a client appears as an anonymised reference rather than a named individual.",
  },
  {
    q: "What happens if the system is breached?",
    a: "Defence is layered. All data is encrypted both at rest and in transit, so exfiltrated data is unreadable. Access is least-privilege and fully logged, so every action is attributable and auditable. Because the AI layer never permanently holds client data, there is no central pool of readable financial records to compromise.",
  },
  {
    q: "How do you handle regulatory compliance across jurisdictions?",
    a: "The system is designed to support MAS (Singapore) and equivalent regional requirements, with data residency, audit trails, access controls and retention policies configured to your obligations. Compliance specifics are confirmed jointly with your compliance team during scoping.",
  },
  {
    q: "Does the AI make decisions automatically?",
    a: "No. The system operates on a human-in-the-loop principle. AI prepares, extracts and drafts; your team reviews and approves. Nothing is posted to client records or issued externally without human sign-off — as shown in the Statement Intake review flow.",
  },
  {
    q: "Who owns the data and any outputs?",
    a: "Abacus retains full ownership of all client data and all outputs the system produces. There is no secondary use of your data for any purpose beyond delivering the service to you.",
  },
];

const COLORS = {
  "Fixed Income": "#0078D4",
  "Listed Equity": "#8764B8",
  "Private Markets": "#107C10",
  "Real Estate": "#CA5010",
  "Cash": "#69797E",
};

const m = (n) => `${FX} ${n.toFixed(1)}M`;
const pct = (n, t) => `${((n / t) * 100).toFixed(1)}%`;

function AbacusIcon({ size = 20, className = "" }) {
  return (
    <img
      src="/abacus-icon.png"
      alt=""
      className={`aoi-brand-icon ${className}`.trim()}
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}

function groupSum(key) {
  const out = {};
  for (const h of HOLDINGS) out[h[key]] = (out[h[key]] || 0) + h.usd;
  return out;
}

export default function App() {
  const [view, setView] = useState("overview");
  return (
    <div className="aoi-root">
      <style>{CSS}</style>
      <Sidebar view={view} setView={setView} />
      <main className="aoi-main">
        <TopBar view={view} />
        <div className="aoi-content">
          {view === "overview" && <Overview setView={setView} />}
          {view === "intake" && <Intake setView={setView} />}
          {view === "consolidated" && <Consolidated />}
          {view === "reporting" && <Reporting />}
          {view === "security" && <SecurityCompliance />}
        </div>
      </main>
    </div>
  );
}

/* ----------------------------- Chrome ----------------------------- */

function Sidebar({ view, setView }) {
  const items = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "intake", label: "Statement Intake", icon: Inbox },
    { id: "consolidated", label: "Consolidated Book", icon: Layers },
    { id: "reporting", label: "Client Reporting", icon: FileText },
    { id: "security", label: "Security & Compliance", icon: ShieldCheck },
  ];
  const soon = [
    { label: "Onboarding & KYC", icon: ShieldCheck },
    { label: "Capital Calls", icon: Banknote },
    { label: "Enquiry Triage", icon: PhoneCall },
  ];
  return (
    <aside className="aoi-side" aria-label="Primary navigation">
      <div className="aoi-brand">
        <div className="aoi-mark">
          <AbacusIcon size={22} />
        </div>
        <div>
          <div className="aoi-brand-name">Abacus</div>
          <div className="aoi-brand-sub">Operations Intelligence</div>
        </div>
      </div>
      <nav className="aoi-nav">
        <div className="aoi-nav-label">Workflows</div>
        {items.map((i) => (
          <button
            key={i.id}
            type="button"
            className={`aoi-nav-item ${view === i.id ? "on" : ""}`}
            onClick={() => setView(i.id)}
            aria-current={view === i.id ? "page" : undefined}
          >
            <i.icon size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{i.label}</span>
          </button>
        ))}
        <div className="aoi-nav-label aoi-nav-label--spaced">On the roadmap</div>
        {soon.map((i) => (
          <div key={i.label} className="aoi-nav-item soon" aria-disabled="true">
            <i.icon size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{i.label}</span>
            <Lock size={12} className="aoi-nav-lock" aria-hidden="true" />
          </div>
        ))}
      </nav>
      <div className="aoi-side-foot">
        <ShieldCheck size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>Private deployment · data never leaves Abacus</span>
      </div>
    </aside>
  );
}

function TopBar({ view }) {
  return (
    <header className="aoi-top">
      <div className="aoi-top-left">
        <nav className="aoi-breadcrumb" aria-label="Breadcrumb">
          <span className="aoi-breadcrumb-root">Back-office console</span>
          <ChevronRight size={14} className="aoi-breadcrumb-sep" aria-hidden="true" />
          <span className="aoi-breadcrumb-current">{VIEW_LABELS[view]}</span>
        </nav>
        <h1 className="aoi-top-title">Multi-Family Office Book</h1>
      </div>
      <div className="aoi-top-right">
        <div className="aoi-meta-chips">
          <div className="aoi-pill"><Building2 size={14} aria-hidden="true" /> 3 family entities</div>
          <div className="aoi-pill"><Layers size={14} aria-hidden="true" /> 5 custodians</div>
        </div>
        <div className="aoi-top-actions">
          <button type="button" className="aoi-icon-btn" aria-label="Search">
            <Search size={16} strokeWidth={1.75} />
          </button>
          <button type="button" className="aoi-icon-btn" aria-label="Notifications">
            <Bell size={16} strokeWidth={1.75} />
          </button>
          <button type="button" className="aoi-icon-btn" aria-label="Settings">
            <Settings size={16} strokeWidth={1.75} />
          </button>
        </div>
        <button type="button" className="aoi-avatar" aria-label="User profile — JL">
          JL
        </button>
      </div>
    </header>
  );
}

/* ---------------------------- Overview ---------------------------- */

function Overview({ setView }) {
  const total = useMemo(() => HOLDINGS.reduce((a, h) => a + h.usd, 0), []);
  const stats = [
    { k: "Book under administration", v: m(total), s: "across 16 positions", accent: "blue" },
    { k: "Statements awaiting processing", v: "5", s: "4 formats · 3 banks", accent: "purple" },
    { k: "Items needing human review", v: "2", s: "flagged, not auto-posted", accent: "amber" },
    { k: "Analyst-hours saved / month", v: "~46", s: "estimated at current volume", accent: "green" },
  ];
  return (
    <div className="aoi-fade">
      <SectionIntro
        title="The back office, at a glance"
        body="Everything below today is stitched together by hand across a dozen banking relationships. This console does the stitching — and shows its working, so your team approves rather than re-types."
      />
      <div className="aoi-stat-grid">
        {stats.map((s) => (
          <div key={s.k} className={`aoi-stat aoi-stat--${s.accent}`}>
            <div className="aoi-stat-k">{s.k}</div>
            <div className="aoi-stat-v">{s.v}</div>
            <div className="aoi-stat-s">{s.s}</div>
          </div>
        ))}
      </div>
      <div className="aoi-flow">
        <div className="aoi-card-header">
          <div className="aoi-card-t">A single back-office cycle</div>
          <span className="aoi-card-sub">End-to-end workflow</span>
        </div>
        <div className="aoi-flow-row">
          {[
            { n: "Intake", d: "Statements arrive in every format", icon: Inbox },
            { n: "Extract", d: "AI reads & normalises each line", icon: Sparkles },
            { n: "Reconcile", d: "Discrepancies flagged for review", icon: ShieldCheck },
            { n: "Consolidate", d: "One book across all custodians", icon: Layers },
            { n: "Report", d: "Client-ready commentary drafted", icon: FileText },
          ].map((step, idx, arr) => (
            <div className="aoi-flow-step" key={step.n}>
              <div className="aoi-flow-ic">
                <step.icon size={18} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div className="aoi-flow-n">{step.n}</div>
              <div className="aoi-flow-d">{step.d}</div>
              {idx < arr.length - 1 && <ArrowRight className="aoi-flow-arrow" size={14} aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
      <div className="aoi-action-bar">
        <button type="button" className="aoi-btn aoi-btn--primary" onClick={() => setView("intake")}>
          Start a processing run <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- Intake ----------------------------- */

function Intake({ setView }) {
  const [phase, setPhase] = useState("idle");
  const [active, setActive] = useState(-1);

  const run = () => {
    setPhase("running");
    setActive(0);
    let i = 0;
    const tick = () => {
      i += 1;
      if (i < STATEMENTS.length) {
        setActive(i);
        setTimeout(tick, 620);
      } else {
        setActive(STATEMENTS.length);
        setTimeout(() => setPhase("done"), 600);
      }
    };
    setTimeout(tick, 620);
  };

  return (
    <div className="aoi-fade">
      <SectionIntro
        title="Statement intake"
        body="Five statements have arrived overnight — a DBS PDF, a UBS spreadsheet, a scanned Mandiri fax, and two more. Watch the assistant read every format, line by line."
      />
      <div className="aoi-toolbar">
        <div className="aoi-toolbar-left">
          <span className="aoi-count">{STATEMENTS.length} documents</span>
          <span className="aoi-count-sep">·</span>
          <span className="aoi-count">4 formats</span>
        </div>
        <div className="aoi-toolbar-right">
          {phase === "idle" && (
            <button type="button" className="aoi-btn aoi-btn--primary aoi-btn--sm" onClick={run}>
              <Sparkles size={15} aria-hidden="true" /> Process all with AI
            </button>
          )}
          {phase === "running" && (
            <span className="aoi-running" role="status" aria-live="polite">
              <span className="aoi-dot" aria-hidden="true" /> Reading documents…
            </span>
          )}
          {phase === "done" && (
            <button type="button" className="aoi-btn aoi-btn--secondary aoi-btn--sm" onClick={() => setView("consolidated")}>
              View consolidated book <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="aoi-doc-list" role="list">
        {STATEMENTS.map((s, idx) => {
          const state =
            phase === "idle" ? "queued"
              : idx < active ? "parsed"
                : idx === active && phase === "running" ? "reading"
                  : phase === "done" ? "parsed" : "queued";
          return <DocRow key={s.id} s={s} state={state} done={phase === "done"} />;
        })}
      </div>

      {phase === "done" && (
        <div className="aoi-message-panel">
          <div className="aoi-message-panel-head">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>Two items held for your review</span>
          </div>
          <div className="aoi-message aoi-message--warning">
            <AlertTriangle size={16} aria-hidden="true" />
            <div>
              <b>Bank Mandiri — IDR valuation uses a 2-day-old FX rate.</b>
              <span>Re-price at today's close before this enters client reporting? The assistant will not post it until you confirm.</span>
            </div>
          </div>
          <div className="aoi-message aoi-message--error">
            <AlertTriangle size={16} aria-hidden="true" />
            <div>
              <b>Julius Baer — Energy Special Situations quantity mismatch.</b>
              <span>Statement shows {FX} 29.5M; last internal NAV recorded {FX} 28.9M. Reconcile against the latest capital account.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DocRow({ s, state, done }) {
  return (
    <div className={`aoi-doc ${state}`} role="listitem">
      <div className="aoi-doc-ic"><s.icon size={18} strokeWidth={1.6} aria-hidden="true" /></div>
      <div className="aoi-doc-main">
        <div className="aoi-doc-cust">{s.custodian}</div>
        <div className="aoi-doc-meta">{s.entity} · {s.format} · {s.lines} positions</div>
      </div>
      <div className="aoi-doc-state">
        {state === "queued" && <span className="aoi-badge aoi-badge--neutral"><Clock size={12} aria-hidden="true" /> Queued</span>}
        {state === "reading" && <span className="aoi-badge aoi-badge--brand"><span className="aoi-dot sm" aria-hidden="true" /> Reading…</span>}
        {state === "parsed" && (
          done && s.status === "fx"
            ? <span className="aoi-badge aoi-badge--warning"><AlertTriangle size={12} aria-hidden="true" /> FX flag</span>
            : done && s.status === "reconcile"
              ? <span className="aoi-badge aoi-badge--error"><AlertTriangle size={12} aria-hidden="true" /> Reconcile</span>
              : <span className="aoi-badge aoi-badge--success"><CheckCircle2 size={12} aria-hidden="true" /> Extracted</span>
        )}
      </div>
    </div>
  );
}

/* -------------------------- Consolidated -------------------------- */

function Consolidated() {
  const total = useMemo(() => HOLDINGS.reduce((a, h) => a + h.usd, 0), []);
  const byAsset = useMemo(() => groupSum("asset"), []);
  const byCust = useMemo(() => groupSum("custodian"), []);
  const byCcy = useMemo(() => groupSum("ccy"), []);

  const pieData = Object.entries(byAsset).map(([name, value]) => ({ name, value }));
  const barData = Object.entries(byCust).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  const top = [...HOLDINGS].sort((a, b) => b.usd - a.usd).slice(0, 5);
  const illiquid = (byAsset["Private Markets"] || 0) + (byAsset["Real Estate"] || 0);

  return (
    <div className="aoi-fade">
      <SectionIntro
        title="One consolidated book"
        body="Five custodians, four currencies, three families — reconciled into a single view. Ask it anything below; every answer is computed live from the consolidated positions."
      />

      <div className="aoi-hero-metric">
        <div className="aoi-hero-metric-main">
          <div className="aoi-con-total-label">Total book under administration</div>
          <div className="aoi-con-total">{m(total)}</div>
        </div>
        <div className="aoi-hero-metric-stats">
          <div className="aoi-hero-stat">
            <span className="aoi-hero-stat-val">{pct(illiquid, total)}</span>
            <span className="aoi-hero-stat-lbl">Illiquid private markets &amp; real estate</span>
          </div>
          <div className="aoi-hero-stat-div" aria-hidden="true" />
          <div className="aoi-hero-stat">
            <span className="aoi-hero-stat-val">{pct(byCcy["USD"], total)}</span>
            <span className="aoi-hero-stat-lbl">USD-denominated</span>
          </div>
        </div>
      </div>

      <div className="aoi-charts">
        <div className="aoi-card">
          <div className="aoi-card-header">
            <div className="aoi-card-t">Allocation by asset class</div>
          </div>
          <div className="aoi-pie-wrap">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={1} stroke="none">
                  {pieData.map((e) => <Cell key={e.name} fill={COLORS[e.name]} />)}
                </Pie>
                <Tooltip content={<PieTip total={total} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="aoi-legend">
              {pieData.sort((a, b) => b.value - a.value).map((e) => (
                <div key={e.name} className="aoi-leg-row">
                  <span className="aoi-leg-dot" style={{ background: COLORS[e.name] }} aria-hidden="true" />
                  <span className="aoi-leg-name">{e.name}</span>
                  <span className="aoi-leg-val">{pct(e.value, total)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="aoi-card">
          <div className="aoi-card-header">
            <div className="aoi-card-t">Exposure by custodian</div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} layout="vertical" margin={{ left: 4, right: 20, top: 8, bottom: 8 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={110} tick={{ fill: "#616161", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<BarTip total={total} />} cursor={{ fill: "rgba(0,120,212,0.06)" }} />
              <Bar dataKey="value" radius={[0, 2, 2, 0]} fill="#0078D4" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <AskBox total={total} byCust={byCust} byCcy={byCcy} byAsset={byAsset} illiquid={illiquid} />

      <div className="aoi-card aoi-card--flush">
        <div className="aoi-card-header aoi-card-header--padded">
          <div className="aoi-card-t">Largest positions</div>
          <span className="aoi-card-sub">Top 5 by value</span>
        </div>
        <div className="aoi-table-wrap">
          <table className="aoi-table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Family entity</th>
                <th>Custodian</th>
                <th>Class</th>
                <th className="r">Value</th>
                <th className="r">% book</th>
              </tr>
            </thead>
            <tbody>
              {top.map((h, i) => (
                <tr key={i}>
                  <td className="aoi-table-primary">{h.name}</td>
                  <td className="muted">{h.entity}</td>
                  <td className="muted">{h.custodian}</td>
                  <td>
                    <span className="aoi-chip" style={{ "--chip-color": COLORS[h.asset] }}>
                      <span className="aoi-chip-dot" aria-hidden="true" />
                      {h.asset}
                    </span>
                  </td>
                  <td className="r mono">{m(h.usd)}</td>
                  <td className="r mono muted">{pct(h.usd, total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PieTip({ active, payload, total }) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return <div className="aoi-tip"><b>{p.name}</b><span>{m(p.value)} · {pct(p.value, total)}</span></div>;
}
function BarTip({ active, payload, total }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return <div className="aoi-tip"><b>{p.name}</b><span>{m(p.value)} · {pct(p.value, total)}</span></div>;
}

function AskBox({ total, byCust, byCcy, byAsset, illiquid }) {
  const [q, setQ] = useState("");
  const [a, setA] = useState(null);
  const topCust = Object.entries(byCust).sort((x, y) => y[1] - x[1])[0];

  const suggestions = [
    "What is our total USD exposure?",
    "Which custodian holds the most?",
    "How much sits in illiquid assets?",
    "How much cash across the book?",
  ];

  const answer = (text) => {
    const t = text.toLowerCase();
    if (t.includes("usd") || t.includes("dollar") || t.includes("currency"))
      return `USD exposure is ${m(byCcy["USD"])} — ${pct(byCcy["USD"], total)} of the book. The balance: SGD ${m(byCcy["SGD"])}, IDR ${m(byCcy["IDR"])}, EUR ${m(byCcy["EUR"])}.`;
    if (t.includes("custodian") || t.includes("bank") || t.includes("most"))
      return `${topCust[0]} holds the most at ${m(topCust[1])} — ${pct(topCust[1], total)} of the consolidated book.`;
    if (t.includes("illiquid") || t.includes("private") || t.includes("liquid"))
      return `${m(illiquid)} is in illiquid private markets and real estate — ${pct(illiquid, total)} of the book. Liquid public assets and cash make up the remainder.`;
    if (t.includes("cash"))
      return `Cash and equivalents total ${m(byAsset["Cash"])} — ${pct(byAsset["Cash"], total)} of the book, spread across USD, SGD and IDR accounts.`;
    if (t.includes("surya") || t.includes("wijaya") || t.includes("tan")) {
      const e = t.includes("surya") ? "Surya Group" : t.includes("wijaya") ? "Wijaya Family Office" : "Tan Holdings SFO";
      const v = HOLDINGS.filter(h => h.entity === e).reduce((s, h) => s + h.usd, 0);
      return `${e} represents ${m(v)} — ${pct(v, total)} of the consolidated book.`;
    }
    return `I read this across the consolidated book of ${m(total)}. Try asking about currency exposure, a custodian, liquidity, cash, or a specific family entity.`;
  };

  const ask = (text) => { setQ(text); setA(answer(text)); };

  return (
    <div className="aoi-ask">
      <div className="aoi-ask-head">
        <div className="aoi-ask-icon" aria-hidden="true"><Sparkles size={16} /></div>
        <div>
          <div className="aoi-ask-title">Ask the book</div>
          <div className="aoi-ask-sub">Natural language queries over consolidated positions</div>
        </div>
      </div>
      <div className="aoi-ask-row">
        <input
          className="aoi-input"
          value={q}
          placeholder="e.g. how much illiquid exposure do we hold?"
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && q.trim() && ask(q)}
          aria-label="Ask a question about the book"
        />
        <button type="button" className="aoi-btn aoi-btn--primary aoi-btn--icon" onClick={() => q.trim() && ask(q)} aria-label="Submit question">
          <Send size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="aoi-sugg">
        {suggestions.map((s) => (
          <button key={s} type="button" className="aoi-sugg-b" onClick={() => ask(s)}>{s}</button>
        ))}
      </div>
      {a && (
        <div className="aoi-ans" role="region" aria-label="Answer">
          <div className="aoi-ans-avatar" aria-hidden="true">AI</div>
          <p>{a}</p>
        </div>
      )}
    </div>
  );
}

/* ---------------------------- Reporting --------------------------- */

function Reporting() {
  const entities = ["Wijaya Family Office", "Tan Holdings SFO", "Surya Group"];
  const [entity, setEntity] = useState(entities[0]);
  const [phase, setPhase] = useState("idle");
  const [text, setText] = useState("");

  const data = useMemo(() => {
    const hs = HOLDINGS.filter((h) => h.entity === entity);
    const tot = hs.reduce((a, h) => a + h.usd, 0);
    const byA = {}; hs.forEach(h => byA[h.asset] = (byA[h.asset] || 0) + h.usd);
    const lead = Object.entries(byA).sort((a, b) => b[1] - a[1])[0];
    const custs = [...new Set(hs.map(h => h.custodian))];
    return { tot, lead, custs, count: hs.length };
  }, [entity]);

  const generate = () => {
    setPhase("writing"); setText("");
    const full = draft(entity, data);
    let i = 0;
    const step = () => {
      i += 6;
      setText(full.slice(0, i));
      if (i < full.length) setTimeout(step, 16);
      else setPhase("done");
    };
    setTimeout(step, 300);
  };

  useEffect(() => { setPhase("idle"); setText(""); }, [entity]);

  return (
    <div className="aoi-fade">
      <SectionIntro
        title="Client reporting"
        body="A first-draft quarterly commentary, written in Abacus's voice from the consolidated numbers — for your team to refine, not author from a blank page."
      />
      <div className="aoi-toolbar">
        <div className="aoi-pivot" role="tablist" aria-label="Select family entity">
          {entities.map((e) => {
            const short = e.replace(" Family Office", "").replace(" SFO", "").replace(" Group", "");
            return (
              <button
                key={e}
                type="button"
                role="tab"
                aria-selected={entity === e}
                className={`aoi-pivot-b ${entity === e ? "on" : ""}`}
                onClick={() => setEntity(e)}
              >
                {short}
              </button>
            );
          })}
        </div>
        <div className="aoi-toolbar-right">
          {phase === "idle" && (
            <button type="button" className="aoi-btn aoi-btn--primary aoi-btn--sm" onClick={generate}>
              <Sparkles size={15} aria-hidden="true" /> Draft commentary
            </button>
          )}
          {phase === "writing" && (
            <span className="aoi-running" role="status" aria-live="polite">
              <span className="aoi-dot" aria-hidden="true" /> Drafting…
            </span>
          )}
          {phase === "done" && (
            <button type="button" className="aoi-btn aoi-btn--secondary aoi-btn--sm" onClick={generate}>
              <Sparkles size={15} aria-hidden="true" /> Regenerate
            </button>
          )}
        </div>
      </div>

      <div className="aoi-doc-paper">
        <div className="aoi-paper-head">
          <div>
            <div className="aoi-paper-eyebrow">Quarterly Portfolio Commentary · Q2 2026</div>
            <div className="aoi-paper-title">{entity}</div>
          </div>
          <div className="aoi-paper-logo">ABACUS</div>
        </div>
        {text ? (
          <div className="aoi-paper-body">
            {text}
            <span className={phase === "writing" ? "aoi-caret" : "aoi-caret hide"} aria-hidden="true" />
          </div>
        ) : (
          <div className="aoi-paper-empty">
            <FileText size={32} strokeWidth={1.25} aria-hidden="true" />
            <p>Select an entity and draft a commentary. Figures are pulled live from the consolidated book.</p>
          </div>
        )}
        {phase === "done" && (
          <div className="aoi-paper-foot">
            <ShieldCheck size={14} aria-hidden="true" />
            Draft for review · figures reconciled to source statements · not yet client-issued
          </div>
        )}
      </div>
    </div>
  );
}

function draft(entity, d) {
  const lead = d.lead[0];
  const leadShare = pct(d.lead[1], d.tot);
  const short = entity.replace(" Family Office", "").replace(" SFO", "").replace(" Group", "");
  return `Over the second quarter, the ${short} portfolio was administered across ${d.custs.length} custodian relationship${d.custs.length > 1 ? "s" : ""} — ${d.custs.join(", ")} — with a consolidated value of ${m(d.tot)} spanning ${d.count} positions.

Allocation remained anchored in ${lead.toLowerCase()}, which represented ${leadShare} of the portfolio and continues to reflect the family's stated preference for long-duration, controlled exposures over short-term liquidity. We see no need to alter this posture in the current environment.

Across custodians, positions have been reconciled to source statements and no material discrepancies remain outstanding following review. Currency exposure is being monitored, with foreign-denominated holdings re-priced to quarter-end rates prior to consolidation.

Looking to the third quarter, we will prioritise a review of the private-market valuations as fresh capital-account statements arrive, and will revert with any rebalancing proposals for the family's consideration. We remain comfortable with the portfolio's overall risk profile and welcome a call at your convenience to discuss in further detail.`;
}

/* ---------------------- Security & Compliance --------------------- */

function SecurityCompliance() {
  const [openItems, setOpenItems] = useState(() => new Set());

  const toggleFaq = (index) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="aoi-fade">
      <SectionIntro
        eyebrow="Trust & governance"
        title="Security & Compliance"
        body="How client data is protected at every step — by design, not by default."
      />

      <div className="aoi-principle-grid">
        {SECURITY_PRINCIPLES.map((p) => (
          <div key={p.title} className="aoi-principle">
            <div className="aoi-principle-ic" aria-hidden="true">
              <p.icon size={18} strokeWidth={1.75} />
            </div>
            <div className="aoi-principle-body">
              <h3 className="aoi-principle-t">{p.title}</h3>
              <p className="aoi-principle-d">{p.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="aoi-card aoi-card--flush aoi-faq">
        <div className="aoi-card-header aoi-card-header--padded">
          <div className="aoi-card-t aoi-card-t--faq">Compliance Questions</div>
        </div>
        <div className="aoi-acc">
          {SECURITY_FAQ.map((item, index) => {
            const isOpen = openItems.has(index);
            const panelId = `security-faq-panel-${index}`;
            const triggerId = `security-faq-trigger-${index}`;
            return (
              <div key={item.q} className={`aoi-acc-item${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  id={triggerId}
                  className="aoi-acc-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(index)}
                >
                  <span className="aoi-acc-q">{item.q}</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.75}
                    className={`aoi-acc-chevron${isOpen ? " open" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`aoi-acc-panel${isOpen ? " open" : ""}`}
                >
                  <div className="aoi-acc-panel-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="aoi-security-foot">
        <Lock size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>
          This summary describes design principles and intended commitments. Final security architecture,
          contractual terms and regulatory specifics are confirmed with Abacus's compliance and security
          teams during scoping.
        </span>
      </div>
    </div>
  );
}

/* ----------------------------- Shared ----------------------------- */

function SectionIntro({ eyebrow, title, body }) {
  return (
    <div className="aoi-intro">
      {eyebrow && <div className="aoi-intro-eyebrow">{eyebrow}</div>}
      <h2 className="aoi-intro-t">{title}</h2>
      <p className="aoi-intro-b">{body}</p>
    </div>
  );
}

/* ------------------------------- CSS ------------------------------ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Segoe+UI:wght@400;500;600;700&display=swap');

.aoi-root{
  --bg-canvas:#F5F5F5;
  --bg-surface:#FFFFFF;
  --bg-subtle:#FAFAFA;
  --bg-hover:#F0F0F0;
  --bg-selected:#EBF3FC;
  --fg-primary:#242424;
  --fg-secondary:#616161;
  --fg-tertiary:#8A8886;
  --stroke-default:#E1DFDD;
  --stroke-subtle:#EDEBE9;
  --brand:#0078D4;
  --brand-hover:#106EBE;
  --brand-pressed:#005A9E;
  --brand-subtle:#EBF3FC;
  --success:#107C10;
  --success-bg:#DFF6DD;
  --warning:#CA5010;
  --warning-bg:#FFF4CE;
  --error:#D13438;
  --error-bg:#FDE7E9;
  --purple:#8764B8;
  --shadow-2:0 0 2px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.14);
  --shadow-4:0 0 2px rgba(0,0,0,.12),0 2px 4px rgba(0,0,0,.14);
  --shadow-8:0 0 2px rgba(0,0,0,.12),0 4px 8px rgba(0,0,0,.14);
  --radius-sm:2px;
  --radius-md:4px;
  --radius-lg:8px;
  display:flex;
  min-height:560px;
  height:760px;
  background:var(--bg-canvas);
  color:var(--fg-primary);
  font-family:'Segoe UI','Segoe UI Web (West European)',-apple-system,BlinkMacSystemFont,system-ui,sans-serif;
  font-size:14px;
  line-height:1.5;
  border-radius:var(--radius-lg);
  overflow:hidden;
  border:1px solid var(--stroke-default);
  box-shadow:var(--shadow-8);
  -webkit-font-smoothing:antialiased;
}
.aoi-root *{box-sizing:border-box;}
.mono{font-family:'Segoe UI',system-ui,sans-serif;font-variant-numeric:tabular-nums;}

/* sidebar */
.aoi-side{
  width:248px;
  flex-shrink:0;
  background:var(--bg-surface);
  border-right:1px solid var(--stroke-default);
  display:flex;
  flex-direction:column;
  padding:16px 12px;
}
.aoi-brand{
  display:flex;
  align-items:center;
  gap:12px;
  padding:8px 8px 20px;
  border-bottom:1px solid var(--stroke-subtle);
  margin-bottom:12px;
}
.aoi-mark{
  width:32px;
  height:32px;
  border-radius:var(--radius-md);
  background:#111;
  border:1px solid #2b2b2b;
  display:grid;
  place-items:center;
  flex-shrink:0;
  padding:5px;
}
.aoi-brand-icon{
  object-fit:contain;
  display:block;
}
.aoi-brand-name{
  font-weight:600;
  font-size:15px;
  color:var(--fg-primary);
  letter-spacing:-.01em;
}
.aoi-brand-sub{
  font-size:12px;
  color:var(--fg-secondary);
  margin-top:1px;
}
.aoi-nav{flex:1;display:flex;flex-direction:column;gap:2px;}
.aoi-nav-label{
  font-size:11px;
  font-weight:600;
  text-transform:uppercase;
  letter-spacing:.06em;
  color:var(--fg-tertiary);
  padding:8px 10px 6px;
}
.aoi-nav-label--spaced{margin-top:16px;}
.aoi-nav-item{
  position:relative;
  display:flex;
  align-items:center;
  gap:10px;
  padding:8px 10px 8px 12px;
  border-radius:var(--radius-md);
  background:none;
  border:none;
  color:var(--fg-secondary);
  font-size:13px;
  cursor:pointer;
  width:100%;
  text-align:left;
  font-family:inherit;
  transition:background .1s ease,color .1s ease;
}
.aoi-nav-item:hover{background:var(--bg-hover);color:var(--fg-primary);}
.aoi-nav-item:focus-visible{outline:2px solid var(--brand);outline-offset:1px;}
.aoi-nav-item.on{
  background:var(--bg-selected);
  color:var(--brand);
  font-weight:600;
}
.aoi-nav-item.on::before{
  content:"";
  position:absolute;
  left:0;
  top:6px;
  bottom:6px;
  width:3px;
  border-radius:2px;
  background:var(--brand);
}
.aoi-nav-item.soon{color:var(--fg-tertiary);cursor:default;opacity:.85;}
.aoi-nav-item.soon:hover{background:none;color:var(--fg-tertiary);}
.aoi-nav-lock{margin-left:auto;opacity:.5;}
.aoi-side-foot{
  font-size:11px;
  color:var(--fg-tertiary);
  display:flex;
  align-items:flex-start;
  gap:8px;
  padding:14px 10px 4px;
  border-top:1px solid var(--stroke-subtle);
  line-height:1.45;
}

/* main */
.aoi-main{flex:1;display:flex;flex-direction:column;min-width:0;background:var(--bg-canvas);}
.aoi-top{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:12px 24px;
  border-bottom:1px solid var(--stroke-default);
  background:var(--bg-surface);
  min-height:56px;
  gap:16px;
}
.aoi-breadcrumb{
  display:flex;
  align-items:center;
  gap:6px;
  font-size:12px;
  color:var(--fg-secondary);
  margin-bottom:2px;
}
.aoi-breadcrumb-root{color:var(--brand);font-weight:500;}
.aoi-breadcrumb-sep{color:var(--fg-tertiary);}
.aoi-breadcrumb-current{color:var(--fg-secondary);}
.aoi-top-title{
  font-weight:600;
  font-size:20px;
  margin:0;
  letter-spacing:-.02em;
  color:var(--fg-primary);
  line-height:1.3;
}
.aoi-top-right{display:flex;align-items:center;gap:12px;}
.aoi-meta-chips{display:flex;align-items:center;gap:8px;}
.aoi-pill{
  display:flex;
  align-items:center;
  gap:6px;
  font-size:12px;
  color:var(--fg-secondary);
  padding:4px 10px;
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-md);
  background:var(--bg-subtle);
  white-space:nowrap;
}
.aoi-top-actions{display:flex;align-items:center;gap:2px;}
.aoi-icon-btn{
  width:32px;
  height:32px;
  display:grid;
  place-items:center;
  border:none;
  background:transparent;
  border-radius:var(--radius-md);
  color:var(--fg-secondary);
  cursor:pointer;
  transition:background .1s ease;
}
.aoi-icon-btn:hover{background:var(--bg-hover);color:var(--fg-primary);}
.aoi-icon-btn:focus-visible{outline:2px solid var(--brand);outline-offset:1px;}
.aoi-avatar{
  width:32px;
  height:32px;
  border-radius:50%;
  background:var(--brand);
  border:none;
  display:grid;
  place-items:center;
  font-size:11px;
  font-weight:600;
  color:#fff;
  cursor:pointer;
  font-family:inherit;
  transition:background .1s ease;
}
.aoi-avatar:hover{background:var(--brand-hover);}
.aoi-avatar:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
.aoi-content{flex:1;overflow-y:auto;padding:24px 28px 32px;}

/* intro */
.aoi-intro{max-width:680px;margin-bottom:24px;}
.aoi-intro-eyebrow{
  font-size:12px;
  font-weight:600;
  color:var(--brand);
  text-transform:uppercase;
  letter-spacing:.06em;
  margin-bottom:6px;
}
.aoi-intro-t{
  font-weight:600;
  font-size:22px;
  margin:0 0 8px;
  letter-spacing:-.02em;
  color:var(--fg-primary);
  line-height:1.25;
}
.aoi-intro-b{color:var(--fg-secondary);margin:0;font-size:14px;line-height:1.55;}

/* stat cards */
.aoi-stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px;}
.aoi-stat{
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:16px 18px;
  box-shadow:var(--shadow-2);
  position:relative;
  overflow:hidden;
}
.aoi-stat::before{
  content:"";
  position:absolute;
  top:0;left:0;right:0;
  height:3px;
  background:var(--brand);
}
.aoi-stat--blue::before{background:var(--brand);}
.aoi-stat--purple::before{background:var(--purple);}
.aoi-stat--amber::before{background:var(--warning);}
.aoi-stat--green::before{background:var(--success);}
.aoi-stat-k{font-size:12px;color:var(--fg-secondary);font-weight:500;}
.aoi-stat-v{
  font-size:28px;
  font-weight:600;
  margin:8px 0 4px;
  color:var(--fg-primary);
  letter-spacing:-.02em;
  line-height:1.1;
}
.aoi-stat-s{font-size:12px;color:var(--fg-tertiary);}

/* flow */
.aoi-flow{
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:20px 22px;
  margin-bottom:20px;
  box-shadow:var(--shadow-2);
}
.aoi-card-header{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:12px;
  margin-bottom:18px;
}
.aoi-card-t{font-size:14px;font-weight:600;color:var(--fg-primary);}
.aoi-card-t--faq{font-size:18px;font-weight:700;letter-spacing:-.01em;}
.aoi-card-sub{font-size:12px;color:var(--fg-tertiary);}
.aoi-flow-row{display:flex;align-items:flex-start;gap:4px;}
.aoi-flow-step{flex:1;position:relative;padding:0 8px 0 0;}
.aoi-flow-ic{
  width:40px;
  height:40px;
  border-radius:var(--radius-lg);
  background:var(--brand-subtle);
  border:1px solid #C7E0F4;
  display:grid;
  place-items:center;
  color:var(--brand);
  margin-bottom:10px;
}
.aoi-flow-n{font-weight:600;font-size:13px;color:var(--fg-primary);}
.aoi-flow-d{font-size:12px;color:var(--fg-secondary);margin-top:4px;line-height:1.4;max-width:140px;}
.aoi-flow-arrow{position:absolute;top:13px;right:-4px;color:var(--fg-tertiary);}

/* buttons */
.aoi-action-bar{margin-top:4px;}
.aoi-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  font-family:inherit;
  font-weight:600;
  font-size:14px;
  padding:8px 16px;
  border-radius:var(--radius-md);
  cursor:pointer;
  border:1px solid transparent;
  transition:background .1s ease,border-color .1s ease,box-shadow .1s ease;
  white-space:nowrap;
}
.aoi-btn:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
.aoi-btn--primary{background:var(--brand);color:#fff;border-color:var(--brand);}
.aoi-btn--primary:hover{background:var(--brand-hover);border-color:var(--brand-hover);}
.aoi-btn--primary:active{background:var(--brand-pressed);}
.aoi-btn--secondary{background:var(--bg-surface);color:var(--fg-primary);border-color:var(--stroke-default);}
.aoi-btn--secondary:hover{background:var(--bg-hover);}
.aoi-btn--sm{padding:6px 12px;font-size:13px;}
.aoi-btn--icon{width:36px;padding:0;}

/* toolbar */
.aoi-toolbar{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:14px;
  margin-bottom:16px;
  flex-wrap:wrap;
  padding:10px 14px;
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  box-shadow:var(--shadow-2);
}
.aoi-toolbar-left,.aoi-toolbar-right{display:flex;align-items:center;gap:8px;}
.aoi-count{font-size:13px;color:var(--fg-secondary);font-weight:500;}
.aoi-count-sep{color:var(--fg-tertiary);}
.aoi-running{display:flex;align-items:center;gap:8px;color:var(--brand);font-size:13px;font-weight:500;}
.aoi-dot{width:8px;height:8px;border-radius:50%;background:var(--brand);animation:pulse 1.2s infinite;}
.aoi-dot.sm{width:6px;height:6px;}
@keyframes pulse{0%,100%{opacity:.4;}50%{opacity:1;}}

/* intake docs */
.aoi-doc-list{display:flex;flex-direction:column;gap:8px;}
.aoi-doc{
  display:flex;
  align-items:center;
  gap:14px;
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:14px 16px;
  transition:border-color .2s ease,box-shadow .2s ease;
  box-shadow:var(--shadow-2);
}
.aoi-doc:hover{border-color:#C8C6C4;}
.aoi-doc.reading{
  border-color:var(--brand);
  box-shadow:0 0 0 1px var(--brand),var(--shadow-4);
}
.aoi-doc-ic{
  width:40px;
  height:40px;
  border-radius:var(--radius-md);
  background:var(--bg-subtle);
  border:1px solid var(--stroke-subtle);
  display:grid;
  place-items:center;
  color:var(--fg-secondary);
  flex-shrink:0;
}
.aoi-doc.reading .aoi-doc-ic,.aoi-doc.parsed .aoi-doc-ic{
  color:var(--brand);
  background:var(--brand-subtle);
  border-color:#C7E0F4;
}
.aoi-doc-main{flex:1;min-width:0;}
.aoi-doc-cust{font-weight:600;font-size:14px;color:var(--fg-primary);}
.aoi-doc-meta{font-size:12px;color:var(--fg-secondary);margin-top:2px;}

/* badges */
.aoi-badge{
  display:inline-flex;
  align-items:center;
  gap:6px;
  font-size:11px;
  font-weight:600;
  padding:4px 10px;
  border-radius:var(--radius-sm);
  white-space:nowrap;
}
.aoi-badge--neutral{color:var(--fg-secondary);background:var(--bg-hover);}
.aoi-badge--brand{color:var(--brand);background:var(--brand-subtle);}
.aoi-badge--success{color:var(--success);background:var(--success-bg);}
.aoi-badge--warning{color:#8A6914;background:var(--warning-bg);}
.aoi-badge--error{color:var(--error);background:var(--error-bg);}

/* message panel */
.aoi-message-panel{
  margin-top:20px;
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:16px;
  box-shadow:var(--shadow-2);
}
.aoi-message-panel-head{
  display:flex;
  align-items:center;
  gap:8px;
  font-weight:600;
  font-size:14px;
  margin-bottom:12px;
  color:var(--fg-primary);
}
.aoi-message{
  display:flex;
  gap:12px;
  padding:12px 14px;
  border-radius:var(--radius-md);
  margin-bottom:8px;
  align-items:flex-start;
  border-left:3px solid;
}
.aoi-message:last-child{margin-bottom:0;}
.aoi-message--warning{background:var(--warning-bg);border-left-color:var(--warning);}
.aoi-message--error{background:var(--error-bg);border-left-color:var(--error);}
.aoi-message div{display:flex;flex-direction:column;gap:4px;}
.aoi-message b{color:var(--fg-primary);font-weight:600;font-size:13px;}
.aoi-message span{color:var(--fg-secondary);font-size:12px;line-height:1.5;}

/* hero metric */
.aoi-hero-metric{
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:20px 24px;
  margin-bottom:16px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:24px;
  flex-wrap:wrap;
  box-shadow:var(--shadow-2);
  border-left:4px solid var(--brand);
}
.aoi-con-total-label{font-size:12px;font-weight:600;color:var(--fg-secondary);text-transform:uppercase;letter-spacing:.04em;}
.aoi-con-total{font-size:36px;font-weight:600;margin:6px 0 0;letter-spacing:-.03em;color:var(--fg-primary);line-height:1.1;}
.aoi-hero-metric-stats{display:flex;align-items:center;gap:20px;}
.aoi-hero-stat{display:flex;flex-direction:column;gap:4px;}
.aoi-hero-stat-val{font-size:20px;font-weight:600;color:var(--fg-primary);}
.aoi-hero-stat-lbl{font-size:12px;color:var(--fg-secondary);max-width:160px;line-height:1.35;}
.aoi-hero-stat-div{width:1px;height:40px;background:var(--stroke-default);}

/* charts & cards */
.aoi-charts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;}
.aoi-card{
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:18px 20px;
  margin-bottom:16px;
  box-shadow:var(--shadow-2);
}
.aoi-card--flush{padding:0;overflow:hidden;}
.aoi-card-header--padded{padding:18px 20px 0;}
.aoi-pie-wrap{display:flex;align-items:center;gap:20px;}
.aoi-legend{flex:1;display:flex;flex-direction:column;gap:10px;}
.aoi-leg-row{display:flex;align-items:center;gap:10px;font-size:13px;}
.aoi-leg-dot{width:10px;height:10px;border-radius:var(--radius-sm);flex-shrink:0;}
.aoi-leg-name{color:var(--fg-secondary);flex:1;}
.aoi-leg-val{font-weight:600;color:var(--fg-primary);}
.aoi-tip{
  background:#fff;
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-md);
  padding:8px 12px;
  font-size:12px;
  display:flex;
  flex-direction:column;
  gap:2px;
  box-shadow:var(--shadow-8);
}
.aoi-tip b{font-weight:600;color:var(--fg-primary);}
.aoi-tip span{color:var(--fg-secondary);font-size:11px;}

/* table */
.aoi-table-wrap{overflow-x:auto;}
.aoi-table{width:100%;border-collapse:collapse;font-size:13px;}
.aoi-table th{
  text-align:left;
  font-weight:600;
  color:var(--fg-secondary);
  font-size:12px;
  padding:10px 16px;
  border-bottom:1px solid var(--stroke-default);
  background:var(--bg-subtle);
  white-space:nowrap;
}
.aoi-table th.r,.aoi-table td.r{text-align:right;}
.aoi-table td{
  padding:12px 16px;
  border-bottom:1px solid var(--stroke-subtle);
  color:var(--fg-primary);
}
.aoi-table tbody tr:hover td{background:var(--bg-hover);}
.aoi-table tbody tr:last-child td{border-bottom:none;}
.aoi-table td.muted{color:var(--fg-secondary);}
.aoi-table-primary{font-weight:500;}
.aoi-chip{
  display:inline-flex;
  align-items:center;
  gap:6px;
  font-size:12px;
  font-weight:500;
  color:var(--chip-color,var(--fg-primary));
}
.aoi-chip-dot{
  width:8px;
  height:8px;
  border-radius:var(--radius-sm);
  background:var(--chip-color,var(--brand));
  flex-shrink:0;
}

/* ask box */
.aoi-ask{
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:18px 20px;
  margin-bottom:16px;
  box-shadow:var(--shadow-2);
}
.aoi-ask-head{display:flex;align-items:flex-start;gap:12px;margin-bottom:14px;}
.aoi-ask-icon{
  width:36px;
  height:36px;
  border-radius:var(--radius-lg);
  background:linear-gradient(135deg,#0078D4,#8764B8);
  display:grid;
  place-items:center;
  color:#fff;
  flex-shrink:0;
}
.aoi-ask-title{font-weight:600;font-size:14px;color:var(--fg-primary);}
.aoi-ask-sub{font-size:12px;color:var(--fg-secondary);margin-top:2px;}
.aoi-ask-row{display:flex;gap:8px;}
.aoi-input{
  flex:1;
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-bottom:2px solid var(--fg-tertiary);
  border-radius:var(--radius-md);
  padding:8px 12px;
  color:var(--fg-primary);
  font-family:inherit;
  font-size:14px;
  outline:none;
  transition:border-color .1s ease;
}
.aoi-input:hover{border-bottom-color:var(--fg-secondary);}
.aoi-input:focus{border-color:var(--brand);border-bottom-color:var(--brand);box-shadow:0 0 0 1px var(--brand);}
.aoi-input::placeholder{color:var(--fg-tertiary);}
.aoi-sugg{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;}
.aoi-sugg-b{
  background:var(--bg-subtle);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-md);
  padding:6px 12px;
  color:var(--fg-secondary);
  font-size:12px;
  cursor:pointer;
  font-family:inherit;
  transition:background .1s ease,border-color .1s ease;
}
.aoi-sugg-b:hover{background:var(--bg-hover);border-color:#C8C6C4;color:var(--fg-primary);}
.aoi-sugg-b:focus-visible{outline:2px solid var(--brand);outline-offset:1px;}
.aoi-ans{
  display:flex;
  gap:12px;
  margin-top:16px;
  padding:14px 16px;
  background:var(--bg-subtle);
  border-radius:var(--radius-lg);
  border:1px solid var(--stroke-subtle);
  align-items:flex-start;
}
.aoi-ans-avatar{
  width:28px;
  height:28px;
  border-radius:var(--radius-md);
  background:linear-gradient(135deg,#0078D4,#8764B8);
  color:#fff;
  display:grid;
  place-items:center;
  font-weight:700;
  font-size:10px;
  flex-shrink:0;
}
.aoi-ans p{margin:0;font-size:14px;line-height:1.55;color:var(--fg-primary);}

/* pivot */
.aoi-pivot{
  display:flex;
  background:var(--bg-subtle);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-md);
  padding:3px;
  gap:2px;
}
.aoi-pivot-b{
  background:none;
  border:none;
  color:var(--fg-secondary);
  font-family:inherit;
  font-size:13px;
  font-weight:500;
  padding:6px 14px;
  border-radius:var(--radius-sm);
  cursor:pointer;
  transition:background .1s ease,color .1s ease;
}
.aoi-pivot-b:hover{color:var(--fg-primary);background:rgba(255,255,255,.6);}
.aoi-pivot-b.on{background:var(--bg-surface);color:var(--fg-primary);box-shadow:var(--shadow-2);font-weight:600;}
.aoi-pivot-b:focus-visible{outline:2px solid var(--brand);outline-offset:1px;}

/* reporting paper */
.aoi-doc-paper{
  background:#fff;
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:32px 36px;
  min-height:300px;
  box-shadow:var(--shadow-4);
  max-width:780px;
}
.aoi-paper-head{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  padding-bottom:16px;
  border-bottom:2px solid var(--fg-primary);
  margin-bottom:20px;
}
.aoi-paper-eyebrow{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--brand);}
.aoi-paper-title{font-size:22px;font-weight:600;margin-top:6px;color:var(--fg-primary);letter-spacing:-.02em;}
.aoi-paper-logo{font-size:13px;font-weight:700;letter-spacing:.12em;color:var(--fg-primary);}
.aoi-paper-body{font-size:14px;line-height:1.75;color:var(--fg-primary);white-space:pre-wrap;}
.aoi-paper-empty{
  color:var(--fg-tertiary);
  font-size:13px;
  padding:40px 0;
  text-align:center;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:12px;
}
.aoi-paper-empty p{margin:0;max-width:360px;line-height:1.5;}
.aoi-caret{
  display:inline-block;
  width:2px;
  height:16px;
  background:var(--brand);
  margin-left:2px;
  vertical-align:text-bottom;
  animation:blink .9s infinite;
}
.aoi-caret.hide{display:none;}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
.aoi-paper-foot{
  display:flex;
  align-items:center;
  gap:8px;
  font-size:12px;
  color:var(--fg-tertiary);
  margin-top:24px;
  padding-top:16px;
  border-top:1px solid var(--stroke-subtle);
}

/* security & compliance */
.aoi-principle-grid{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:12px;
  margin-bottom:20px;
}
.aoi-principle{
  display:flex;
  gap:14px;
  align-items:flex-start;
  background:var(--bg-surface);
  border:1px solid var(--stroke-default);
  border-radius:var(--radius-lg);
  padding:18px 20px;
  box-shadow:var(--shadow-2);
}
.aoi-principle-ic{
  width:40px;
  height:40px;
  flex-shrink:0;
  border-radius:var(--radius-lg);
  background:var(--brand-subtle);
  border:1px solid #C7E0F4;
  display:grid;
  place-items:center;
  color:var(--brand);
}
.aoi-principle-body{min-width:0;}
.aoi-principle-t{
  margin:0 0 6px;
  font-size:14px;
  font-weight:600;
  color:var(--fg-primary);
  line-height:1.35;
}
.aoi-principle-d{
  margin:0;
  font-size:13px;
  line-height:1.55;
  color:var(--fg-secondary);
}
.aoi-faq{margin-bottom:20px;}
.aoi-acc{border-top:1px solid var(--stroke-subtle);}
.aoi-acc-item{border-bottom:1px solid var(--stroke-subtle);}
.aoi-acc-item:last-child{border-bottom:none;}
.aoi-acc-trigger{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  width:100%;
  padding:14px 20px;
  background:none;
  border:none;
  cursor:pointer;
  text-align:left;
  font-family:inherit;
  color:var(--fg-primary);
  transition:background .1s ease;
}
.aoi-acc-trigger:hover{background:var(--bg-hover);}
.aoi-acc-trigger:focus-visible{
  outline:2px solid var(--brand);
  outline-offset:-2px;
  background:var(--bg-hover);
}
.aoi-acc-q{
  font-size:14px;
  font-weight:600;
  line-height:1.45;
  flex:1;
}
.aoi-acc-chevron{
  flex-shrink:0;
  color:var(--fg-tertiary);
  transition:transform .22s ease;
}
.aoi-acc-chevron.open{transform:rotate(180deg);}
.aoi-acc-panel{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .22s ease;
}
.aoi-acc-panel.open{grid-template-rows:1fr;}
.aoi-acc-panel[aria-hidden="true"] .aoi-acc-panel-inner{visibility:hidden;}
.aoi-acc-panel-inner{overflow:hidden;}
.aoi-acc-panel-inner p{
  margin:0;
  padding:0 20px 16px 20px;
  font-size:13px;
  line-height:1.6;
  color:var(--fg-secondary);
  max-width:720px;
}
.aoi-security-foot{
  display:flex;
  align-items:flex-start;
  gap:10px;
  font-size:12px;
  line-height:1.55;
  color:var(--fg-tertiary);
  max-width:720px;
  padding-top:4px;
}
.aoi-security-foot svg{flex-shrink:0;margin-top:2px;}

.aoi-fade{animation:fade .25s ease;}
@keyframes fade{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:none;}}

@media(max-width:900px){
  .aoi-side{display:none;}
  .aoi-stat-grid{grid-template-columns:repeat(2,1fr);}
  .aoi-charts{grid-template-columns:1fr;}
  .aoi-flow-row{flex-wrap:wrap;gap:12px;}
  .aoi-flow-step{flex:1 1 42%;}
  .aoi-flow-arrow{display:none;}
  .aoi-meta-chips{display:none;}
  .aoi-doc-paper{padding:24px;}
  .aoi-hero-metric{flex-direction:column;align-items:flex-start;}
  .aoi-principle-grid{grid-template-columns:1fr;}
}
@media(prefers-reduced-motion:reduce){
  .aoi-fade,.aoi-dot,.aoi-caret{animation:none;}
  .aoi-acc-panel,.aoi-acc-chevron{transition:none;}
}
`;
