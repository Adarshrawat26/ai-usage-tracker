"use client";

import { AITool, getToolStatus, getDaysUntilExpiry } from "@/lib/types";

interface ToolCardProps {
  tool: AITool;
  onEdit: (tool: AITool) => void;
  onDelete: (id: string) => void;
}

const colorMap: Record<string, string> = {
  orange: "from-orange-500/20 to-orange-600/5 border-orange-500/30",
  blue: "from-blue-500/20 to-blue-600/5 border-blue-500/30",
  green: "from-green-500/20 to-green-600/5 border-green-500/30",
  purple: "from-purple-500/20 to-purple-600/5 border-purple-500/30",
  red: "from-red-500/20 to-red-600/5 border-red-500/30",
  pink: "from-pink-500/20 to-pink-600/5 border-pink-500/30",
  yellow: "from-yellow-500/20 to-yellow-600/5 border-yellow-500/30",
  cyan: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/30",
};

const progressColorMap: Record<string, string> = {
  orange: "bg-orange-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  red: "bg-red-500",
  pink: "bg-pink-500",
  yellow: "bg-yellow-500",
  cyan: "bg-cyan-500",
};

export default function ToolCard({ tool, onEdit, onDelete }: ToolCardProps) {
  const status = getToolStatus(tool);
  const daysLeft = getDaysUntilExpiry(tool);
  const usagePercent = tool.usageLimit > 0 ? Math.min((tool.currentUsage / tool.usageLimit) * 100, 100) : 0;
  const cardGradient = colorMap[tool.color] ?? colorMap.blue;
  const progressColor = progressColorMap[tool.color] ?? progressColorMap.blue;

  const statusBadge = () => {
    switch (status) {
      case "expired":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-red-500/20 text-red-400 border border-red-500/30">Expired</span>;
      case "expiring-soon":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse">Expiring in {daysLeft}d</span>;
      case "over-limit":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-red-500/20 text-red-400 border border-red-500/30">Over Limit</span>;
      case "near-limit":
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">Near Limit</span>;
      default:
        return <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Active</span>;
    }
  };

  const alertBanner = () => {
    if (status === "expired") {
      return <div className="mt-3 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">⚠ Subscription has expired</div>;
    }
    if (status === "expiring-soon") {
      return <div className="mt-3 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">⏰ Expires in {daysLeft} day{daysLeft !== 1 ? "s" : ""} — renew soon</div>;
    }
    if (status === "over-limit" || status === "near-limit") {
      return <div className="mt-3 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">📊 {usagePercent.toFixed(0)}% of usage limit reached</div>;
    }
    return null;
  };

  return (
    <div className={`relative rounded-2xl border bg-gradient-to-br ${cardGradient} p-5 flex flex-col gap-4 backdrop-blur-sm transition-all duration-200 hover:scale-[1.01] hover:shadow-xl hover:shadow-black/20`}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{tool.icon}</span>
          <div>
            <h3 className="font-semibold text-white text-base leading-tight">{tool.name}</h3>
            <p className="text-xs text-white/40 capitalize mt-0.5">{tool.category.replace("-", " ")}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {statusBadge()}
        </div>
      </div>

      {/* Cost */}
      <div className="flex items-center gap-4 text-sm">
        <div>
          <p className="text-white/40 text-xs">Monthly Cost</p>
          <p className="text-white font-bold text-lg">${tool.cost}</p>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div>
          <p className="text-white/40 text-xs">Expires</p>
          <p className="text-white font-medium">
            {daysLeft < 0 ? "Expired" : daysLeft === 0 ? "Today" : `${daysLeft}d left`}
          </p>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div>
          <p className="text-white/40 text-xs">Expiry Date</p>
          <p className="text-white font-medium">{new Date(tool.expiryDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
        </div>
      </div>

      {/* Usage Bar */}
      {tool.usageLimit > 0 && (
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-white/50">Usage</span>
            <span className="text-white/70 font-medium">{tool.currentUsage} / {tool.usageLimit}</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${usagePercent >= 100 ? "bg-red-500" : usagePercent >= 80 ? "bg-amber-500" : progressColor}`}
              style={{ width: `${usagePercent}%` }}
            />
          </div>
          <p className="text-xs text-white/30 mt-1">{usagePercent.toFixed(0)}% used</p>
        </div>
      )}

      {/* Alert */}
      {alertBanner()}

      {/* Notes */}
      {tool.notes && (
        <p className="text-xs text-white/40 truncate">{tool.notes}</p>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-1 border-t border-white/10">
        <button
          onClick={() => onEdit(tool)}
          className="flex-1 text-xs font-medium py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white/70 hover:text-white transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(tool.id)}
          className="flex-1 text-xs font-medium py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
