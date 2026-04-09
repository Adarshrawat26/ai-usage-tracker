"use client";

import { AITool, getToolStatus } from "@/lib/types";

interface StatsBarProps {
  tools: AITool[];
}

export default function StatsBar({ tools }: StatsBarProps) {
  const totalCost = tools.reduce((sum, t) => sum + t.cost, 0);
  const activeCount = tools.filter((t) => getToolStatus(t) === "active").length;
  const alertCount = tools.filter((t) => {
    const s = getToolStatus(t);
    return s === "expiring-soon" || s === "near-limit" || s === "expired" || s === "over-limit";
  }).length;
  const expiredCount = tools.filter((t) => getToolStatus(t) === "expired").length;

  const stats = [
    { label: "Total Tools", value: tools.length, icon: "🛠", color: "text-indigo-400" },
    { label: "Monthly Spend", value: `$${totalCost}`, icon: "💳", color: "text-emerald-400" },
    { label: "Active", value: activeCount, icon: "✅", color: "text-green-400" },
    { label: "Needs Attention", value: alertCount, icon: "⚠️", color: "text-amber-400" },
    { label: "Expired", value: expiredCount, icon: "❌", color: "text-red-400" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl bg-white/5 border border-white/10 px-4 py-4 flex flex-col gap-1"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{s.icon}</span>
            <span className="text-xs text-white/40 uppercase tracking-wider">{s.label}</span>
          </div>
          <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
        </div>
      ))}
    </div>
  );
}
