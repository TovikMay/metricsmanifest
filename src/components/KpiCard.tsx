"use client";

import { ArrowUpRight, ArrowDownRight, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "check";
  icon: LucideIcon;
  iconBg?: string;
  iconColor?: string;
  borderColor?: string;
}

export default function KpiCard({
  label,
  value,
  delta,
  trend,
  icon: Icon,
  iconBg = "bg-blue-50",
  iconColor = "text-blue-600",
  borderColor,
}: KpiCardProps) {
  const deltaColor =
    trend === "down" ? "text-[var(--danger)]" : "text-[var(--success)]";

  return (
    <div
      className={`rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
        borderColor ? `border-l-4 ${borderColor}` : "border-[var(--border)]"
      }`}
    >
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">
          {label}
        </p>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconBg}`}
        >
          <Icon className={`h-4 w-4 ${iconColor}`} />
        </div>
      </div>
      <p className="mt-2 text-3xl font-bold text-[var(--text-primary)]">{value}</p>
      <div
        className={`mt-2 flex items-center gap-1 text-sm font-medium ${deltaColor}`}
      >
        {trend === "up" && <ArrowUpRight className="h-4 w-4" />}
        {trend === "down" && <ArrowDownRight className="h-4 w-4" />}
        {trend === "check" && <CheckCircle2 className="h-4 w-4" />}
        <span>{delta}</span>
      </div>
    </div>
  );
}
