"use client";

// Mobilisation Centre Dashboard — pixel-style clone
// Single-page dashboard built with Next.js (App Router), Tailwind CSS,
// Recharts for the charts, and lucide-react for icons.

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
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronRight,
  Download,
  LayoutGrid,
  Link2,
  Megaphone,
  Plus,
  Search,
  Settings,
  Truck,
  Users,
  Wallet,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Static data                                                         */
/* ------------------------------------------------------------------ */

const NAV_ITEMS = [
  { label: "Overview", icon: LayoutGrid, active: true },
  { label: "Outreach", icon: Megaphone, active: false },
  { label: "Connects", icon: Link2, active: false },
  { label: "Transport", icon: Truck, active: false },
  { label: "Work Plans", icon: Activity, active: false },
];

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
  { day: "Mon", value: 320 },
  { day: "Tue", value: 450 },
  { day: "Wed", value: 380 },
  { day: "Thu", value: 620 },
  { day: "Fri", value: 540 },
  { day: "Sat", value: 780 },
  { day: "Sun", value: 690 },
];
// Light-to-dark blue per bar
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
  {
    place: "Central Plaza",
    type: "Street",
    date: "2023-08-12",
    labourers: 24,
    reached: "1,240",
    souls: 320,
  },
  {
    place: "Greenwood High",
    type: "School",
    date: "2023-08-10",
    labourers: 18,
    reached: "860",
    souls: 210,
  },
  {
    place: "Riverside Market",
    type: "Market",
    date: "2023-08-08",
    labourers: 30,
    reached: "1,580",
    souls: 410,
  },
  {
    place: "Unity Park",
    type: "Open Air",
    date: "2023-08-05",
    labourers: 22,
    reached: "1,100",
    souls: 280,
  },
  {
    place: "Hillview Estate",
    type: "Door-to-Door",
    date: "2023-08-02",
    labourers: 15,
    reached: "540",
    souls: 130,
  },
];

const SOULS_PER_PLACE = [
  { place: "Riverside Market", value: 410, color: "#10b981" },
  { place: "Central Plaza", value: 320, color: "#3b82f6" },
  { place: "Unity Park", value: 280, color: "#ef4444" },
  { place: "Greenwood High", value: 210, color: "#f97316" },
  { place: "Hillview Estate", value: 130, color: "#60a5fa" },
];

const WORK_PLAN_TARGETS = [
  {
    label: "New Converts",
    target: "15,000",
    status: "ON TRACK",
    statusColor: "text-emerald-600 bg-emerald-50",
    barColor: "bg-emerald-500",
    progress: 72,
  },
  {
    label: "Connect Formation",
    target: "500",
    status: "DELAYED",
    statusColor: "text-red-600 bg-red-50",
    barColor: "bg-red-500",
    progress: 45,
  },
  {
    label: "Labourer Deployment",
    target: "2,000",
    status: "AHEAD",
    statusColor: "text-blue-600 bg-blue-50",
    barColor: "bg-blue-500",
    progress: 88,
  },
];

const TRANSPORT_STAGES = [
  { stage: "Stage A", trips: 142, pct: 100 },
  { stage: "Stage B", trips: 98, pct: 69 },
  { stage: "Stage C", trips: 76, pct: 54 },
];

const CONNECT_ACTIVITY = [
  { id: "CONN-0922", souls: 12, date: "2023-08-12" },
  { id: "CONN-0845", souls: 8, date: "2023-08-10" },
  { id: "CONN-1102", souls: 15, date: "2023-08-09" },
];

const AUGUST_BARS = [40, 65, 50, 80, 60, 90, 70, 55];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DashboardPage() {
  const [trendTab, setTrendTab] = useState<"Week" | "Month">("Week");

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <TopBar />

      <div className="flex flex-1">
        <Sidebar />

        {/* Main content ------------------------------------------------ */}
        <main className="flex-1 overflow-x-hidden px-6 py-6 lg:px-8">
          {/* Dashboard header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Dashboard Overview
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Real-time mobilisation performance and outreach metrics.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50">
                <Download className="h-4 w-4" />
                Export Data
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600">
                <Plus className="h-4 w-4" />
                New Outreach
              </button>
            </div>
          </div>

          {/* KPI cards */}
          <section className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {KPIS.map((kpi) => (
              <KpiCard key={kpi.label} {...kpi} />
            ))}
          </section>

          {/* Trend + Labourer performance */}
          <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <SoulsTrendCard tab={trendTab} onTab={setTrendTab} />
            </div>
            <LabourerPerformanceCard />
          </section>

          {/* Recent outreach reports table */}
          <section className="mb-6">
            <OutreachReportsTable />
          </section>

          {/* Bottom analytics grid */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-4">
            <SoulsPerPlaceCard />
            <WorkPlansTargetsCard />
            <TransportEfficiencyCard />
            <ConnectActivityCard />
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Top bar                                                             */
/* ------------------------------------------------------------------ */

function TopBar() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-4 lg:px-6">
      {/* Logo */}
      <div className="flex w-56 items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
          <Activity className="h-5 w-5" />
        </div>
        <span className="text-lg font-extrabold tracking-tight text-slate-900">
          METRICS
        </span>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search across mobilisation data..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Right cluster */}
      <div className="ml-auto flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500" />
        </button>
        <button className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700">
          <Settings className="h-5 w-5" />
        </button>
        <div className="ml-1 border-l border-slate-200 pl-4">
          <span className="text-sm font-semibold text-slate-900">
            Mobilisation Centre
          </span>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar                                                             */
/* ------------------------------------------------------------------ */

function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <nav className="flex-1 space-y-1 p-4">
        {NAV_ITEMS.map(({ label, icon: Icon, active }) => (
          <a
            key={label}
            href="#"
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </a>
        ))}
      </nav>

      {/* Admin profile */}
      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
            SA
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              System Administrator
            </p>
            <p className="truncate text-xs text-slate-500">admin@mobcentre.org</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* KPI card                                                            */
/* ------------------------------------------------------------------ */

function KpiCard({
  label,
  value,
  delta,
  trend,
  icon: Icon,
  iconBg,
  iconColor,
}: {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "check";
  icon: typeof Users;
  iconBg: string;
  iconColor: string;
}) {
  const deltaColor =
    trend === "down" ? "text-red-600" : "text-emerald-600";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBg}`}>
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
      <div className={`mt-2 flex items-center gap-1 text-sm font-medium ${deltaColor}`}>
        {trend === "up" && <ArrowUpRight className="h-4 w-4" />}
        {trend === "down" && <ArrowDownRight className="h-4 w-4" />}
        {trend === "check" && <CheckCircle2 className="h-4 w-4" />}
        <span>{delta}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Souls Won Trend                                                     */
/* ------------------------------------------------------------------ */

function SoulsTrendCard({
  tab,
  onTab,
}: {
  tab: "Week" | "Month";
  onTab: (t: "Week" | "Month") => void;
}) {
  return (
    <div className="h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Souls Won Trend
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Aggregated weekly data across all regions
          </p>
        </div>
        <div className="flex rounded-lg bg-slate-100 p-1">
          {(["Week", "Month"] as const).map((t) => (
            <button
              key={t}
              onClick={() => onTab(t)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                tab === t
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={SOULS_TREND} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={36}>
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
  const bars = [
    { label: "Soul Winning Activity", value: 88, color: "bg-orange-500" },
    { label: "Connect Integration", value: 64, color: "bg-blue-500" },
  ];

  return (
    <div className="h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">
        Labourer Performance
      </h2>
      <p className="mt-0.5 text-xs text-slate-500">
        Productivity across mobilisation teams
      </p>

      <div className="mt-6 space-y-6">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{b.label}</span>
              <span className="font-semibold text-slate-900">{b.value}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${b.color}`}
                style={{ width: `${b.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Recent Outreach Reports table                                       */
/* ------------------------------------------------------------------ */

function OutreachReportsTable() {
  const headers = [
    "Outreach Place",
    "Type",
    "Date",
    "Labourers",
    "Reached",
    "Souls",
    "Status",
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">
          Recent Outreach Reports
        </h2>
        <a
          href="#"
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          View all <ChevronRight className="h-4 w-4" />
        </a>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              {headers.map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {OUTREACH_REPORTS.map((r) => (
              <tr key={r.place} className="transition hover:bg-slate-50">
                <td className="px-5 py-4 font-medium text-slate-900">
                  {r.place}
                </td>
                <td className="px-5 py-4 text-slate-600">{r.type}</td>
                <td className="px-5 py-4 text-slate-600">{r.date}</td>
                <td className="px-5 py-4 text-slate-600">{r.labourers}</td>
                <td className="px-5 py-4 text-slate-600">{r.reached}</td>
                <td className="px-5 py-4 font-semibold text-slate-900">
                  {r.souls}
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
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
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">
        Souls Won per Outreach Place
      </h2>
      <p className="mt-0.5 text-xs text-slate-500">Top performing locations</p>

      <div className="mt-6 space-y-4">
        {SOULS_PER_PLACE.map((d) => (
          <div key={d.place}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-slate-600">{d.place}</span>
              <span className="font-semibold text-slate-900">{d.value}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(d.value / max) * 100}%`,
                  backgroundColor: d.color,
                }}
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

function WorkPlansTargetsCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">
        Work Plans Targets
      </h2>
      <p className="mt-0.5 text-xs text-slate-500">Quarterly objectives</p>

      <div className="mt-6 space-y-5">
        {WORK_PLAN_TARGETS.map((t) => (
          <div key={t.label}>
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700">{t.label}</p>
                <p className="text-xs text-slate-400">Target: {t.target}</p>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide ${t.statusColor}`}
              >
                {t.status}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${t.barColor}`}
                style={{ width: `${t.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Transport Efficiency                                                */
/* ------------------------------------------------------------------ */

function TransportEfficiencyCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">
        Transport Efficiency
      </h2>
      <p className="mt-0.5 text-xs text-slate-500">Trips completed by stage</p>

      <div className="mt-6 space-y-4">
        {TRANSPORT_STAGES.map((s) => (
          <div key={s.stage}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{s.stage}</span>
              <span className="text-slate-500">{s.trips} trips</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-500"
                style={{ width: `${s.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Alert */}
      <div className="mt-6 flex gap-3 rounded-lg border border-red-200 bg-red-50 p-3">
        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
          !
        </div>
        <p className="text-xs leading-relaxed text-red-700">
          3 vehicle incidents reported in West Stage. Immediate maintenance
          required.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Recent Connect Activity + gauge                                     */
/* ------------------------------------------------------------------ */

function ConnectActivityCard() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900">
        Recent Connect Activity
      </h2>

      <div className="mt-4 space-y-3">
        {CONNECT_ACTIVITY.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <Link2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{c.id}</p>
                <p className="text-xs text-slate-400">{c.date}</p>
              </div>
            </div>
            <span className="text-sm font-semibold text-emerald-600">
              +{c.souls} souls
            </span>
          </div>
        ))}
      </div>

      {/* Gauge */}
      <div className="mt-6 flex flex-col items-center">
        <Gauge value={2060} />
        <p className="mt-2 text-sm font-medium text-slate-500">
          Available saints
        </p>
      </div>

      {/* August mini bar chart */}
      <div className="mt-5">
        <div className="mb-2 flex items-center gap-2 text-xs text-slate-400">
          <Wallet className="h-3.5 w-3.5" />
          <span>August</span>
        </div>
        <div className="flex h-16 items-end gap-1.5">
          {AUGUST_BARS.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-blue-400"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Gauge({ value }: { value: number }) {
  const size = 160;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.78; // 78% filled arc
  const dash = circumference * progress;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2563eb"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-slate-900">
          ${value.toLocaleString()}
        </span>
        <span className="text-xs text-slate-400">balance</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 py-6 text-sm text-slate-500 sm:flex-row">
      <p>© 2023 MOBILISATION CENTRE SYSTEM</p>
      <div className="flex items-center gap-6">
        <a href="#" className="hover:text-slate-700">
          Privacy Policy
        </a>
        <a href="#" className="hover:text-slate-700">
          Terms of Service
        </a>
        <a href="#" className="hover:text-slate-700">
          System Status
        </a>
      </div>
    </footer>
  );
}
