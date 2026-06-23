"use client";

/* ===================================================================
   Shared Dashboard Layout
   Persistent sidebar + dynamic top bar across both dashboard views.
   =================================================================== */

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Activity,
  Bell,
  ChevronDown,
  ClipboardList,
  Eye,
  FolderOpen,
  LayoutGrid,
  Link2,
  LogOut,
  Megaphone,
  Search,
  Settings,
  TrendingUp,
  Truck,
  HelpCircle,
} from "lucide-react";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/* Navigation config                                                   */
/* ------------------------------------------------------------------ */

const NAV_SECTIONS = [
  {
    title: "Mobilisation Centre",
    basePath: "/dashboard/mobilisation",
    items: [
      { label: "Overview", icon: LayoutGrid, href: "/dashboard/mobilisation" },
      { label: "Outreach", icon: Megaphone, href: "/dashboard/mobilisation" },
      { label: "Connects", icon: Link2, href: "/dashboard/mobilisation" },
      { label: "Transport", icon: Truck, href: "/dashboard/mobilisation" },
      { label: "Work Plans", icon: Activity, href: "/dashboard/mobilisation" },
    ],
  },
  {
    title: "National Secretariat",
    basePath: "/dashboard/national",
    items: [
      { label: "National Overview", icon: LayoutGrid, href: "/dashboard/national" },
      { label: "Regional Analytics", icon: TrendingUp, href: "/dashboard/national" },
      { label: "Progress Tracker", icon: ClipboardList, href: "/dashboard/national" },
      { label: "Event Oversight", icon: Eye, href: "/dashboard/national" },
      { label: "Resources", icon: FolderOpen, href: "/dashboard/national" },
    ],
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMobilisation = pathname.startsWith("/dashboard/mobilisation");
  const isNational = pathname.startsWith("/dashboard/national");

  const pageTitle = isMobilisation
    ? "Mobilisation Centre"
    : "National Secretariat Dashboard";
  const searchPlaceholder = isMobilisation
    ? "Search across mobilisation data..."
    : "Search data...";

  return (
    <div className="flex min-h-screen bg-[var(--neutral)]">
      {/* Sidebar */}
      <Sidebar isMobilisation={isMobilisation} isNational={isNational} />

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-[var(--border)] bg-white px-6">
          {/* Search */}
          <div className="relative flex-1 max-w-lg">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--neutral)] py-2 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Right cluster */}
          <div className="ml-auto flex items-center gap-3">
            <button className="relative rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-slate-100">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--orange)]" />
            </button>
            <button className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-slate-100">
              <Settings className="h-5 w-5" />
            </button>
            <div className="ml-1 border-l border-[var(--border)] pl-4">
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {pageTitle}
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto px-6 py-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sidebar component                                                   */
/* ------------------------------------------------------------------ */

function Sidebar({
  isMobilisation,
  isNational,
}: {
  isMobilisation: boolean;
  isNational: boolean;
}) {
  const [mobOpen, setMobOpen] = useState(true);
  const [natOpen, setNatOpen] = useState(true);

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-[var(--border)] bg-white lg:flex">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-[var(--border)] px-5">
        <span className="text-lg font-bold text-[var(--text-primary)]">
          Practical
        </span>
        <span className="rounded border border-amber-400 px-1 py-0.5 text-xs font-bold text-amber-600">
          UI
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {/* Mobilisation Centre section */}
        <SidebarSection
          title="Mobilisation Centre"
          open={mobOpen}
          onToggle={() => setMobOpen(!mobOpen)}
          items={NAV_SECTIONS[0].items}
          isActive={isMobilisation}
        />

        {/* National Secretariat section */}
        <SidebarSection
          title="National Secretariat"
          open={natOpen}
          onToggle={() => setNatOpen(!natOpen)}
          items={NAV_SECTIONS[1].items}
          isActive={isNational}
        />
      </nav>

      {/* Bottom: Admin profile + Support/Logout */}
      <div className="border-t border-[var(--border)] p-4 space-y-3">
        <Link
          href="#"
          className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <HelpCircle className="h-4 w-4" />
          Support
        </Link>
        <Link
          href="#"
          className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Link>
        <div className="flex items-center gap-3 pt-2 border-t border-[var(--border)]">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-white">
            SA
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
              System Administrator
            </p>
            <p className="truncate text-xs text-[var(--text-muted)]">
              admin@manifest.org
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function SidebarSection({
  title,
  open,
  onToggle,
  items,
  isActive,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  items: { label: string; icon: typeof LayoutGrid; href: string }[];
  isActive: boolean;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition ${
          isActive
            ? "text-[var(--text-primary)]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "" : "-rotate-90"}`}
        />
      </button>
      {open && (
        <div className="mt-1 space-y-0.5 pl-1">
          {items.map(({ label, icon: Icon, href }, idx) => {
            const isItemActive = isActive && idx === 0;
            return (
              <Link
                key={label}
                href={href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isItemActive
                    ? "bg-[var(--sidebar-active)] text-white"
                    : "text-[var(--text-secondary)] hover:bg-[var(--sidebar-hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
