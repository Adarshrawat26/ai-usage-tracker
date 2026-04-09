export interface AITool {
  id: string;
  name: string;
  category: "ai-assistant" | "code-editor" | "design" | "other";
  buyDate: string;       // ISO date string
  expiryDate: string;    // ISO date string
  cost: number;          // monthly cost in USD
  usageLimit: number;    // e.g. number of credits / queries / seats
  currentUsage: number;
  color: string;         // tailwind color accent
  icon: string;          // emoji icon
  notes?: string;
}

export type ToolStatus = "active" | "expiring-soon" | "expired" | "near-limit" | "over-limit";

export function getToolStatus(tool: AITool): ToolStatus {
  const today = new Date();
  const expiry = new Date(tool.expiryDate);
  const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const usagePercent = tool.usageLimit > 0 ? (tool.currentUsage / tool.usageLimit) * 100 : 0;

  if (daysUntilExpiry < 0) return "expired";
  if (tool.currentUsage >= tool.usageLimit && tool.usageLimit > 0) return "over-limit";
  if (daysUntilExpiry <= 7) return "expiring-soon";
  if (usagePercent >= 80) return "near-limit";
  return "active";
}

export function getDaysUntilExpiry(tool: AITool): number {
  const today = new Date();
  const expiry = new Date(tool.expiryDate);
  return Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}
