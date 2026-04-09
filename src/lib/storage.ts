import { AITool } from "./types";

const STORAGE_KEY = "ai-usage-tracker-tools";

export function loadTools(): AITool[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getDefaultTools();
  } catch {
    return getDefaultTools();
  }
}

export function saveTools(tools: AITool[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));
}

function getDefaultTools(): AITool[] {
  const today = new Date();
  const nextMonth = new Date(today);
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  const nearExpiry = new Date(today);
  nearExpiry.setDate(nearExpiry.getDate() + 5);

  return [
    {
      id: "1",
      name: "Claude Pro",
      category: "ai-assistant",
      buyDate: new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0],
      expiryDate: nextMonth.toISOString().split("T")[0],
      cost: 20,
      usageLimit: 100,
      currentUsage: 83,
      color: "orange",
      icon: "🤖",
      notes: "Main AI assistant for coding and writing",
    },
    {
      id: "2",
      name: "Cursor Pro",
      category: "code-editor",
      buyDate: new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0],
      expiryDate: nearExpiry.toISOString().split("T")[0],
      cost: 20,
      usageLimit: 500,
      currentUsage: 120,
      color: "blue",
      icon: "⚡",
      notes: "AI code editor",
    },
    {
      id: "3",
      name: "ChatGPT Plus",
      category: "ai-assistant",
      buyDate: new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0],
      expiryDate: nextMonth.toISOString().split("T")[0],
      cost: 20,
      usageLimit: 50,
      currentUsage: 10,
      color: "green",
      icon: "💬",
    },
    {
      id: "4",
      name: "Figma Pro",
      category: "design",
      buyDate: new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0],
      expiryDate: nextMonth.toISOString().split("T")[0],
      cost: 15,
      usageLimit: 10,
      currentUsage: 3,
      color: "purple",
      icon: "🎨",
      notes: "Design & prototyping",
    },
  ];
}
