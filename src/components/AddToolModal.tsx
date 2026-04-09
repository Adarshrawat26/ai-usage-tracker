"use client";

import { useState, useEffect } from "react";
import { AITool } from "@/lib/types";

interface AddToolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tool: AITool) => void;
  editTool?: AITool | null;
}

const TOOL_PRESETS = [
  { name: "Claude Pro", icon: "🤖", color: "orange", category: "ai-assistant" as const, cost: 20 },
  { name: "Cursor Pro", icon: "⚡", color: "blue", category: "code-editor" as const, cost: 20 },
  { name: "ChatGPT Plus", icon: "💬", color: "green", category: "ai-assistant" as const, cost: 20 },
  { name: "Figma Pro", icon: "🎨", color: "purple", category: "design" as const, cost: 15 },
  { name: "GitHub Copilot", icon: "🐙", color: "cyan", category: "code-editor" as const, cost: 10 },
  { name: "Perplexity Pro", icon: "🔍", color: "pink", category: "ai-assistant" as const, cost: 20 },
];

const COLORS = ["orange", "blue", "green", "purple", "red", "pink", "yellow", "cyan"];
const ICONS = ["🤖", "⚡", "💬", "🎨", "🐙", "🔍", "✨", "🚀", "🧠", "🛠", "📊", "🎯"];

const today = new Date().toISOString().split("T")[0];
const nextMonth = (() => {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  return d.toISOString().split("T")[0];
})();

const defaultForm = {
  name: "",
  category: "ai-assistant" as AITool["category"],
  buyDate: today,
  expiryDate: nextMonth,
  cost: 20,
  usageLimit: 100,
  currentUsage: 0,
  color: "blue",
  icon: "🤖",
  notes: "",
};

export default function AddToolModal({ isOpen, onClose, onSave, editTool }: AddToolModalProps) {
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (editTool) {
      setForm({
        name: editTool.name,
        category: editTool.category,
        buyDate: editTool.buyDate,
        expiryDate: editTool.expiryDate,
        cost: editTool.cost,
        usageLimit: editTool.usageLimit,
        currentUsage: editTool.currentUsage,
        color: editTool.color,
        icon: editTool.icon,
        notes: editTool.notes ?? "",
      });
    } else {
      setForm(defaultForm);
    }
  }, [editTool, isOpen]);

  if (!isOpen) return null;

  const handlePreset = (preset: (typeof TOOL_PRESETS)[0]) => {
    setForm((f) => ({ ...f, name: preset.name, icon: preset.icon, color: preset.color, category: preset.category, cost: preset.cost }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tool: AITool = {
      id: editTool?.id ?? crypto.randomUUID(),
      ...form,
    };
    onSave(tool);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-[#111827] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-white font-semibold text-lg">{editTool ? "Edit Tool" : "Add AI Tool"}</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors text-xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Presets */}
          {!editTool && (
            <div>
              <p className="text-xs text-white/40 mb-2 uppercase tracking-wider">Quick Add</p>
              <div className="flex flex-wrap gap-2">
                {TOOL_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => handlePreset(p)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    <span>{p.icon}</span>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Icon + Name */}
          <div className="flex gap-3">
            <div className="w-20">
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Icon</label>
              <select
                value={form.icon}
                onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-2 py-2 text-white text-lg focus:outline-none focus:border-white/30"
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Tool Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Claude Pro"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/20 focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          {/* Category + Color */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as AITool["category"] }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white/30"
              >
                <option value="ai-assistant">AI Assistant</option>
                <option value="code-editor">Code Editor</option>
                <option value="design">Design</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Color</label>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, color: c }))}
                    className={`w-6 h-6 rounded-full transition-all ${form.color === c ? "ring-2 ring-white ring-offset-1 ring-offset-[#111827] scale-110" : "opacity-60 hover:opacity-100"}`}
                    style={{ backgroundColor: `var(--color-${c}-500, #888)` }}
                    title={c}
                  >
                    <span className="sr-only">{c}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Buy Date</label>
              <input
                type="date"
                required
                value={form.buyDate}
                onChange={(e) => setForm((f) => ({ ...f, buyDate: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Expiry Date</label>
              <input
                type="date"
                required
                value={form.expiryDate}
                onChange={(e) => setForm((f) => ({ ...f, expiryDate: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          {/* Cost + Limits */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Cost ($/mo)</label>
              <input
                type="number"
                min={0}
                step={0.01}
                required
                value={form.cost}
                onChange={(e) => setForm((f) => ({ ...f, cost: parseFloat(e.target.value) || 0 }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Usage Limit</label>
              <input
                type="number"
                min={0}
                value={form.usageLimit}
                onChange={(e) => setForm((f) => ({ ...f, usageLimit: parseInt(e.target.value) || 0 }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white/30"
              />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Current Usage</label>
              <input
                type="number"
                min={0}
                value={form.currentUsage}
                onChange={(e) => setForm((f) => ({ ...f, currentUsage: parseInt(e.target.value) || 0 }))}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Notes (optional)</label>
            <input
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="e.g. Team plan, shared with design team"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/20 focus:outline-none focus:border-white/30"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
            >
              {editTool ? "Save Changes" : "Add Tool"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
