"use client";

import { useState, useEffect, useMemo } from "react";
import { AITool, getToolStatus } from "@/lib/types";
import { loadTools, saveTools } from "@/lib/storage";
import ToolCard from "@/components/ToolCard";
import AddToolModal from "@/components/AddToolModal";
import StatsBar from "@/components/StatsBar";

type FilterType = "all" | "active" | "expiring-soon" | "near-limit" | "expired";
type SortType = "name" | "cost" | "expiry" | "usage";

export default function Dashboard() {
  const [tools, setTools] = useState<AITool[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTool, setEditTool] = useState<AITool | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("expiry");
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTools(loadTools());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveTools(tools);
  }, [tools, mounted]);

  const handleSave = (tool: AITool) => {
    setTools((prev) => {
      const exists = prev.find((t) => t.id === tool.id);
      return exists ? prev.map((t) => (t.id === tool.id ? tool : t)) : [...prev, tool];
    });
  };

  const handleDelete = (id: string) => {
    setTools((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEdit = (tool: AITool) => {
    setEditTool(tool);
    setModalOpen(true);
  };

  const filteredTools = useMemo(() => {
    let result = [...tools];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) => t.name.toLowerCase().includes(q) || t.category.includes(q));
    }

    if (filter !== "all") {
      result = result.filter((t) => getToolStatus(t) === filter);
    }

    result.sort((a, b) => {
      switch (sort) {
        case "name": return a.name.localeCompare(b.name);
        case "cost": return b.cost - a.cost;
        case "expiry": return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
        case "usage": {
          const pa = a.usageLimit > 0 ? a.currentUsage / a.usageLimit : 0;
          const pb = b.usageLimit > 0 ? b.currentUsage / b.usageLimit : 0;
          return pb - pa;
        }
        default: return 0;
      }
    });

    return result;
  }, [tools, search, filter, sort]);

  const alertTools = tools.filter((t) => {
    const s = getToolStatus(t);
    return s === "expiring-soon" || s === "near-limit" || s === "expired" || s === "over-limit";
  });

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-lg">🧠</div>
              <h1 className="text-2xl font-bold text-white">AI Usage Tracker</h1>
            </div>
            <p className="text-white/40 text-sm mt-1 ml-12">Track your AI tools, subscriptions &amp; usage</p>
          </div>
          <button
            onClick={() => { setEditTool(null); setModalOpen(true); }}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-indigo-600/20 text-sm"
          >
            <span className="text-base">+</span>
            Add Tool
          </button>
        </div>

        {/* Alert Banner */}
        {alertTools.length > 0 && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
            <span className="text-xl mt-0.5">⚠️</span>
            <div>
              <p className="text-amber-400 font-semibold text-sm">
                {alertTools.length} tool{alertTools.length > 1 ? "s" : ""} need{alertTools.length === 1 ? "s" : ""} attention
              </p>
              <p className="text-amber-400/60 text-xs mt-0.5">
                {alertTools.map((t) => t.name).join(", ")}
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="mb-6">
          <StatsBar tools={tools} />
        </div>

        {/* Filters + Search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tools..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-white/20"
          />
          <div className="flex gap-2 flex-wrap">
            {(["all", "active", "expiring-soon", "near-limit", "expired"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors capitalize ${
                  filter === f
                    ? "bg-indigo-600 text-white"
                    : "bg-white/5 text-white/50 hover:text-white hover:bg-white/10"
                }`}
              >
                {f.replace("-", " ")}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/70 focus:outline-none focus:border-white/20"
          >
            <option value="expiry">Sort: Expiry</option>
            <option value="name">Sort: Name</option>
            <option value="cost">Sort: Cost</option>
            <option value="usage">Sort: Usage</option>
          </select>
        </div>

        {/* Grid */}
        {filteredTools.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-white/40 text-lg font-medium">
              {tools.length === 0 ? "No tools yet" : "No tools match your filter"}
            </p>
            <p className="text-white/20 text-sm mt-2">
              {tools.length === 0 ? "Click \"Add Tool\" to get started" : "Try a different filter or search term"}
            </p>
            {tools.length === 0 && (
              <button
                onClick={() => { setEditTool(null); setModalOpen(true); }}
                className="mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors text-sm"
              >
                Add your first tool
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>

      <AddToolModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditTool(null); }}
        onSave={handleSave}
        editTool={editTool}
      />
    </div>
  );
}
