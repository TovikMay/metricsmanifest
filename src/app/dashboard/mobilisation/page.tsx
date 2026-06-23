"use client";

/* ===================================================================
   Mobilisation Centre Dashboard
   Route: /dashboard/mobilisation
   Pixel-perfect replication from the provided screenshot.
   =================================================================== */

import { useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  Download,
  Filter,
  Link2,
  Megaphone,
  MoreVertical,
  Plus,
  Truck,
  Users,
} from "lucide-react";
import KpiCard from "@/components/KpiCard";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const KPIS = [
  {
    label: "Total Souls Won",
    value: "12,482",
    delta: "+12.5% vs last month",
    trend: "up" as const,
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "Active Outreaches",
    value: "156",
    delta: "+4 new this week",
    trend: "up" as const,
    icon: Megaphone,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    label: "Active Connects",
    value: "3,120",
    delta: "-2.4% attrition",
    trend: "down" as const,
    icon: Link2,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    borderColor: "border-l-orange-400",
  },
  {
    label: "Transport Status",
    value: "94.8%",
    delta: "Target reached",
    trend: "check" as const,
    icon: Truck,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

const SOULS_TREND = [
  { day: "MON", value: 120 },
  { day: "TUE", value: 220 },
  { day: "WED", value: 280 },
  { day: "THU", value: 320 },
  { day: "FRI", value: 380 },
  { day: "SAT", value: 500 },
  { day: "SUN", value: 450 },
];
const TREND_COLORS = [
  "#bfdbfe",
  "#93c5fd",
  "#60a5fa",
  "#3b82f6",
  "#2563eb",
  "#1d4ed8",
  "#1e40af",
];

const OUTREACH_REPORTS = [
  { place: "Central Plaza", type: "Public Space", date: "2023-11-24", labourers: 12, reached: "450", souls: 56 },
  { place: "Greenwood High", type: "Educational", date: "2023-11-23", labourers: 8, reached: "320", souls: 42 },
  { place: "Tech Park North", type: "Professional", date: "2023-11-22", labourers: 15, reached: "1,200", souls: 114 },
  { place: "Mercy Hospital", type: "Healthcare", date: "2023-11-22", labourers: 5, reached: "85", souls: 18 },
  { place: "Westside Market", type: "Market Place", date: "2023-11-21", labourers: 20, reached: "800", souls: 72 },
];

const SOULS_PER_PLACE = [
  { place: "Central Plaza", value: 56, color: "#3b82f6" },
  { place: "Greenwood", value: 42, color: "#10b981" },
  { place: "Tech Park", value: 114, color: "#f97316" },
  { place: "Mercy Hosp.", value: 18, color: "#ef4444" },
  { place: "Westside", value: 72, color: "#60a5fa" },
];

const WORK_PLAN_TARGETS = [
  { label: "New Converts", target: "15,000", status: "ON TRACK", statusColor: "text-emerald-600", barColor: "bg-blue-500", progress: 72 },
  { label: "Connect Formation", target: "500", status: "DELAYED", statusColor: "text-[var(--danger)]", barColor: "bg-orange-500", progress: 45 },
  { label: "Labourer Deployment", target: "2,000", status: "AHEAD", statusColor: "text-emerald-600", barColor: "bg-emerald-500", progress: 88 },
];

const TRANSPORT_STAGES = [
  { stage: "Stage A (South)", trips: 12, color: "bg-emerald-500" },
  { stage: "Stage B (East)", trips: 18, color: "bg-emerald-500" },
  { stage: "Stage C (West)", trips: 4, color: "bg-red-500" },
];

const CONNECT_ACTIVITY = [
  { id: "CONN-0922", date: "Nov 23 • Attendance: 45", souls: 12 },
  { id: "CONN-0845", date: "Nov 23 • Attendance: 32", souls: 8 },
  { id: "CONN-1102", date: "Nov 22 • Attendance: 18", souls: 4 },
];

const AUGUST_BARS = [30, 50, 40, 65, 55, 75, 60, 45, 70, 50, 60, 80];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function MobilisationPage() {
  const [trendTab, setTrendTab] = useState<"Week" | "Month">("Week");

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Real-time mobilisation performance and outreach metrics.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--text-primary)] shadow-sm hover:bg-slate-50">
            <Download className="h-4 w-4" />
            Export Data
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-[var(--orange)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600">
            <Plus className="h-4 w-4" />
            New Outreach
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      {/* Souls Won Trend + Labourer Performance */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SoulsTrendChart tab={trendTab} onTab={setTrendTab} />
        </div>
        <LabourerPerformanceCard />
      </section>

      {/* Outreach Reports Table */}
      <section className="mb-6">
        <OutreachReportsTable />
      </section>

      {/* Bottom 4-column analytics */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-4">
        <SoulsPerPlaceCard />
        <WorkPlansCard />
        <TransportCard />
        <ConnectActivityCard />
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] py-6 text-xs text-[var(--text-muted)] uppercase tracking-wide sm:flex-row">
        <p>© 2023 Mobilisation Centre System</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[var(--text-secondary)]">Privacy Policy</a>
          <a href="#" className="hover:text-[var(--text-secondary)]">Terms of Service</a>
          <a href="#" className="hover:text-[var(--text-secondary)]">System Status</a>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Souls Won Trend Chart                                               */
/* ------------------------------------------------------------------ */

function SoulsTrendChart({
  tab,
  onTab,
}: {
  tab: "Week" | "Month";
  onTab: (t: "Week" | "Month") => void;
}) {
  return (
    <div className="h-full rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Souls Won Trend
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Aggregated weekly data across all regions
          </p>
        </div>
        <div className="flex rounded-lg border border-[var(--border)] bg-white p-0.5">
          {(["Week", "Month"] as const).map((t) => (
            <button
              key={t}
              onClick={() => onTab(t)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                tab === t
                  ? "bg-slate-900 text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={SOULS_TREND}
            margin={{ top: 8, right: 0, left: -20, bottom: 0 }}
          >
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
              {SOULS_TREND.map((_, i) => (
                <Cell key={i} fill={TREND_COLORS[i]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Labourer Performance                                                */
/* ------------------------------------------------------------------ */

function LabourerPerformanceCard() {
  return (
    <div className="h-full rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Labourer Performance
      </h2>
      <div className="mt-6 space-y-5">
        <ProgressRow label="Soul Winning Activity" value={88} color="bg-[var(--orange)]" />
        <ProgressRow label="Connect Integration" value={64} color="bg-[var(--primary)]" />
      </div>
    </div>
  );
}

function ProgressRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-[var(--text-primary)]">{label}</span>
        <span className="font-bold text-[var(--text-primary)]">{value}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Outreach Reports Table                                              */
/* ------------------------------------------------------------------ */

function OutreachReportsTable() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            Recent Outreach Reports
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Real-time reports from the field labourers.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-slate-100">
            <Filter className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-slate-100">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-slate-50">
              {["Outreach Place", "Type", "Date", "Labourers", "Reached", "Souls", "Status"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {OUTREACH_REPORTS.map((r) => (
              <tr key={r.place} className="transition hover:bg-slate-50">
                <td className="px-5 py-3.5 font-semibold text-[var(--text-primary)]">{r.place}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.type}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.date}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.labourers}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.reached}</td>
                <td className="px-5 py-3.5 font-bold text-[var(--text-primary)]">{r.souls}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Completed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Souls Won per Outreach Place                                        */
/* ------------------------------------------------------------------ */

function SoulsPerPlaceCard() {
  const max = Math.max(...SOULS_PER_PLACE.map((d) => d.value));
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Souls Won per Outreach Place
      </h2>
      <div className="mt-5 space-y-4">
        {SOULS_PER_PLACE.map((d) => (
          <div key={d.place}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">{d.place}</span>
              <span className="font-bold text-[var(--text-primary)]">{d.value}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{ width: `${(d.value / max) * 100}%`, backgroundColor: d.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Work Plans Targets                                                  */
/* ------------------------------------------------------------------ */

function WorkPlansCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Work Plans Targets
      </h2>
      <div className="mt-2 grid grid-cols-4 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        <span>KPI</span>
        <span>Target</span>
        <span>Progress</span>
        <span className="text-right">Status</span>
      </div>
      <div className="mt-4 space-y-4">
        {WORK_PLAN_TARGETS.map((t) => (
          <div key={t.label} className="grid grid-cols-4 items-center gap-1">
            <span className="text-sm font-medium text-[var(--text-primary)]">{t.label}</span>
            <span className="text-sm text-[var(--text-secondary)]">{t.target}</span>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${t.barColor}`} style={{ width: `${t.progress}%` }} />
            </div>
            <span className={`text-right text-xs font-bold italic ${t.statusColor}`}>
              {t.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Transport Efficiency                                                */
/* ------------------------------------------------------------------ */

function TransportCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Transport Efficiency
      </h2>
      <div className="mt-5 space-y-3">
        {TRANSPORT_STAGES.map((s) => (
          <div key={s.stage} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
              <span className="text-sm text-[var(--text-secondary)]">{s.stage}</span>
            </div>
            <span className="text-sm font-bold text-[var(--text-primary)]">{s.trips} Trips</span>
          </div>
        ))}
      </div>
      {/* Alert */}
      <div className="mt-5 flex gap-3 rounded-lg bg-red-50 p-3 border border-red-100">
        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <span className="text-red-500 text-sm">⚠</span>
        </div>
        <p className="text-xs leading-relaxed text-red-700">
          3 vehicle incidents reported in West Stage. Immediate maintenance required.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Recent Connect Activity + Gauge                                     */
/* ------------------------------------------------------------------ */

function ConnectActivityCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Recent Connect Activity
      </h2>
      <div className="mt-4 space-y-2.5">
        {CONNECT_ACTIVITY.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2">
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">{c.id}</p>
              <p className="text-[11px] text-[var(--text-muted)]">{c.date}</p>
            </div>
            <span className="text-sm font-bold text-[var(--success)]">+{c.souls}</span>
            <span className="text-[10px] text-[var(--text-muted)]">Souls Won</span>
          </div>
        ))}
      </div>
      <button className="mt-3 w-full rounded-lg border border-[var(--border)] py-2 text-xs font-semibold text-[var(--text-secondary)] hover:bg-slate-50">
        View All Connects
      </button>

      {/* Gauge + August chart */}
      <div className="mt-5 flex flex-col items-center">
        <GaugeCircle value={2060} />
        <p className="mt-1 text-xs text-[var(--text-muted)]">Available saints</p>
      </div>
      <div className="mt-4">
        <p className="mb-2 text-xs text-[var(--text-muted)]">August</p>
        <div className="flex h-12 items-end gap-1">
          {AUGUST_BARS.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-indigo-200"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function GaugeCircle({ value }: { value: number }) {
  const size = 130;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.75;
  const dash = circumference * progress;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#4f46e5"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-[var(--text-primary)]">${value.toLocaleString()}</span>
      </div>
    </div>
  );
}
