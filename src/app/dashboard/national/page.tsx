"use client";

/* ===================================================================
   National Secretariat Dashboard
   Route: /dashboard/national
   Pixel-perfect replication from the provided screenshot.
   =================================================================== */

import {
  Bar,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Line,
  ComposedChart,
  CartesianGrid,
} from "recharts";
import {
  ArrowRight,
  Calendar,
  Download,
  Plus,
  TrendingUp,
  Users,
  Activity,
  BarChart3,
} from "lucide-react";
import KpiCard from "@/components/KpiCard";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const KPIS = [
  {
    label: "Total Souls Won",
    value: "12,842",
    delta: "12.5% increase",
    trend: "up" as const,
    icon: Users,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "Total Attendance",
    value: "84,209",
    delta: "4.2% increase",
    trend: "up" as const,
    icon: Activity,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    label: "National Compliance %",
    value: "94.2%",
    delta: "1.1% decrease",
    trend: "down" as const,
    icon: BarChart3,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    label: "KPI Achievement Rate",
    value: "88.7%",
    delta: "7.8% vs goal",
    trend: "up" as const,
    icon: TrendingUp,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
];

const GROWTH_DATA = [
  { region: "Central", soulsWon: 55, attendance: 70 },
  { region: "Northern", soulsWon: 80, attendance: 82 },
  { region: "Southern", soulsWon: 60, attendance: 65 },
  { region: "Western", soulsWon: 50, attendance: 55 },
];

const REGION_COMPARISON = [
  { region: "North Central", value: 92, color: "#3b82f6" },
  { region: "South East", value: 84, color: "#3b82f6" },
  { region: "South West", value: 78, color: "#3b82f6" },
  { region: "North West", value: 62, color: "#f97316" },
  { region: "North East", value: 45, color: "#1e293b" },
];

const REGION_PERFORMANCE = [
  { name: "Nakawa", soulsWon: "2,410", attendance: "18,500", growth: "+14.2%", growthColor: "text-emerald-600", score: "Excellent", scoreColor: "bg-emerald-50 text-emerald-700" },
  { name: "Kampala", soulsWon: "1,890", attendance: "12,200", growth: "+8.5%", growthColor: "text-emerald-600", score: "Excellent", scoreColor: "bg-emerald-50 text-emerald-700" },
  { name: "Nsambya", soulsWon: "1,620", attendance: "10,800", growth: "-2.1%", growthColor: "text-red-600", score: "Warning", scoreColor: "bg-red-50 text-red-700" },
  { name: "Gayaza", soulsWon: "840", attendance: "5,400", growth: "+12.0%", growthColor: "text-emerald-600", score: "Excellent", scoreColor: "bg-emerald-50 text-emerald-700" },
];

const WORK_PLANS = [
  { title: "Missionary Outreach Q3", pct: 75, color: "bg-blue-500", kpi: "KPI: 15,000 Souls • STATUS: Active" },
  { title: "Regional Leadership Summit", pct: 100, color: "bg-slate-800", kpi: "KPI: 50 Regions • STATUS: Completed" },
  { title: "Infrastructure Audit", pct: 32, color: "bg-red-500", kpi: "KPI: 200 Units • STATUS: Delayed" },
];

const EVENTS = [
  { title: "My Great Price", date: "OCT 24 - 26 • Naguru", metric: "22,400", metricLabel: "Expected Att." },
  { title: "Leadership Excellence Forum", date: "SEP 12 • Naguru", metric: "412", metricLabel: "Souls Won", metricColor: "text-emerald-600" },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function NationalPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">
            National Secretariat Dashboard
          </h1>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            System Overview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--text-primary)] shadow-sm hover:bg-slate-50">
            <Calendar className="h-4 w-4" />
            Last 30 Days
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-[var(--orange)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600">
            <Download className="h-4 w-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      {/* National Growth Trends + Region Comparison */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <GrowthTrendsChart />
        </div>
        <RegionComparisonCard />
      </section>

      {/* Region Performance + Work Plans */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RegionPerformanceTable />
        </div>
        <WorkPlansCard />
      </section>

      {/* Events + Insights */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <EventsCard />
        <InsightsCard />
      </section>

      {/* FAB */}
      <button className="fixed bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--orange)] text-white shadow-lg hover:bg-orange-600 z-30">
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* National Growth Trends                                              */
/* ------------------------------------------------------------------ */

function GrowthTrendsChart() {
  return (
    <div className="h-full rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            National Growth Trends
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Correlation between souls won and attendance across all regions.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Souls Won
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Attendance
          </span>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-3">
        <span className="text-xs text-[var(--text-muted)]">Souls Won</span>
        <select className="rounded border border-[var(--border)] px-2 py-1 text-xs text-[var(--text-secondary)]">
          <option>Nakawa A</option>
        </select>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={GROWTH_DATA} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 11 }} domain={[0, 100]} />
            <Bar dataKey="soulsWon" radius={[4, 4, 0, 0]} barSize={50}>
              {GROWTH_DATA.map((entry, i) => (
                <Cell key={i} fill={entry.region === "Northern" ? "#f59e0b" : "#c7d2fe"} />
              ))}
            </Bar>
            <Line type="monotone" dataKey="attendance" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Region Comparison                                                   */
/* ------------------------------------------------------------------ */

function RegionComparisonCard() {
  return (
    <div className="h-full rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Region Comparison
      </h2>
      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
        Comparative KPI performance by territory.
      </p>
      <div className="mt-5 space-y-4">
        {REGION_COMPARISON.map((r) => (
          <div key={r.region}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-[var(--text-primary)]">{r.region}</span>
              <span className="font-bold text-[var(--text-primary)]">{r.value}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{ width: `${r.value}%`, backgroundColor: r.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Region Performance Table                                            */
/* ------------------------------------------------------------------ */

function RegionPerformanceTable() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          Region Performance
        </h2>
        <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
          View Full List <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-slate-50">
              {["Region Name", "Souls Won", "Attendance", "Growth", "KPI Score"].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {REGION_PERFORMANCE.map((r) => (
              <tr key={r.name} className="transition hover:bg-slate-50">
                <td className="px-5 py-3.5 font-semibold text-[var(--text-primary)]">{r.name}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.soulsWon}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)]">{r.attendance}</td>
                <td className={`px-5 py-3.5 font-semibold ${r.growthColor}`}>{r.growth}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${r.scoreColor}`}>
                    {r.score}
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
/* Work Plans                                                          */
/* ------------------------------------------------------------------ */

function WorkPlansCard() {
  return (
    <div className="h-full rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-[var(--text-primary)]">Work Plans</h2>
        <span className="rounded bg-[var(--orange)] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
          National Level
        </span>
      </div>
      <div className="space-y-5">
        {WORK_PLANS.map((wp) => (
          <div key={wp.title}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm font-semibold text-[var(--text-primary)]">{wp.title}</span>
              <span className="text-sm font-bold text-[var(--text-primary)]">{wp.pct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${wp.color}`} style={{ width: `${wp.pct}%` }} />
            </div>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">{wp.kpi}</p>
          </div>
        ))}
      </div>
      <button className="mt-5 w-full rounded-lg border border-[var(--border)] py-2.5 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)] hover:bg-slate-50">
        Manage All Plans
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Upcoming & Recent Events                                            */
/* ------------------------------------------------------------------ */

function EventsCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-[var(--text-primary)]">
        Upcoming & Recent Events
      </h2>
      <div className="mt-5 space-y-4">
        {EVENTS.map((e) => (
          <div key={e.title} className="flex items-center gap-4 rounded-lg border border-[var(--border)] p-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-800">
              <Calendar className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{e.title}</p>
              <p className="text-xs text-[var(--text-muted)]">{e.date}</p>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${e.metricColor || "text-[var(--text-primary)]"}`}>
                {e.metric}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">{e.metricLabel}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Insights Card                                                       */
/* ------------------------------------------------------------------ */

function InsightsCard() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm relative overflow-hidden">
      {/* Background blurred data table effect */}
      <div className="absolute top-0 right-0 w-64 h-32 opacity-20 bg-gradient-to-l from-slate-200 to-transparent pointer-events-none" />

      <span className="inline-block rounded bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white mb-3">
        Insights
      </span>
      <h2 className="text-xl font-bold text-[var(--text-primary)]">
        Regional Expansion Strategy
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        Our analysis indicates a 22% opportunity gap in North-East territories.
        Current work plans have been adjusted to prioritize resource allocation
        to the Bauchi and Gombe regional sectors for Q4.
      </p>
      <div className="mt-5 flex items-center gap-8">
        <div>
          <p className="text-3xl font-bold text-[var(--text-primary)]">22%</p>
          <p className="text-xs text-[var(--text-muted)]">Growth Gap</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-emerald-600">+$1.2M</p>
          <p className="text-xs text-[var(--text-muted)]">Budget Pivot</p>
        </div>
      </div>
    </div>
  );
}
