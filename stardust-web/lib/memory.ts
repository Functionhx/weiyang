import fs from "node:fs";
import path from "node:path";
import {
  memoryDir,
  dreamsDir,
  memoryIndexFile,
  userFile,
  tasksFile,
  readTextSafe,
} from "./workspace";

const DATE_RE = /^(\d{4}-\d{2}-\d{2})\.md$/;

// ── Daily memory files: memory/YYYY-MM-DD.md ────────────────────────────
// Format (written by CowAgent agent/memory/summarizer.py):
//   # Daily Memory: YYYY-MM-DD
//   ## <Kind> (HH:MM)
//   - bullet
export interface DailyBlock {
  kind: string;
  time: string | null;
  bullets: string[];
  prose: string[];
}
export interface DailyEntry {
  date: string;
  blocks: DailyBlock[];
  bulletCount: number;
}

export function listDailyDates(): string[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(memoryDir());
  } catch {
    return [];
  }
  return files
    .map((f) => f.match(DATE_RE)?.[1])
    .filter((d): d is string => !!d)
    .sort()
    .reverse(); // newest first
}

export function parseDaily(date: string): DailyEntry | null {
  const file = path.join(memoryDir(), `${date}.md`);
  const text = readTextSafe(file);
  if (text == null) return null;

  const blocks: DailyBlock[] = [];
  let cur: DailyBlock | null = null;
  let bulletCount = 0;

  for (const line of text.split("\n")) {
    if (line.startsWith("# ")) continue; // file title
    const h = line.match(/^##\s+(.*?)\s*$/);
    if (h) {
      const heading = h[1];
      const tm = heading.match(/^(.*?)\s*\((\d{2}:\d{2})\)\s*$/);
      cur = {
        kind: tm ? tm[1].trim() : heading.trim(),
        time: tm ? tm[2] : null,
        bullets: [],
        prose: [],
      };
      blocks.push(cur);
      continue;
    }
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (!cur) {
      cur = { kind: "记录", time: null, bullets: [], prose: [] };
      blocks.push(cur);
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      cur.bullets.push(trimmed.slice(2).trim());
      bulletCount++;
    } else {
      cur.prose.push(trimmed);
    }
  }
  return { date, blocks, bulletCount };
}

export function recentDailies(limit = 14): DailyEntry[] {
  return listDailyDates()
    .slice(0, limit)
    .map(parseDaily)
    .filter((e): e is DailyEntry => !!e);
}

// ── Long-term memory: MEMORY.md ─────────────────────────────────────────
export interface MemoryGroup {
  title: string;
  items: string[];
}

export function parseLongTerm(): MemoryGroup[] {
  const text = readTextSafe(memoryIndexFile());
  if (text == null) return [];
  const groups: MemoryGroup[] = [];
  let cur: MemoryGroup | null = null;
  for (const line of text.split("\n")) {
    if (line.startsWith("# ")) continue;
    const h = line.match(/^##\s+(.*?)\s*$/);
    if (h) {
      cur = { title: h[1].trim(), items: [] };
      groups.push(cur);
      continue;
    }
    const t = line.trim();
    if ((t.startsWith("- ") || t.startsWith("* ")) && cur) {
      cur.items.push(t.slice(2).trim());
    }
  }
  return groups.filter((g) => g.items.length > 0);
}

// ── Dream / 情绪晚报 diaries: memory/dreams/*.md ─────────────────────────
export interface Dream {
  name: string;
  date: string | null;
  body: string;
}

export function listDreams(limit = 30): Dream[] {
  let files: string[] = [];
  try {
    files = fs.readdirSync(dreamsDir());
  } catch {
    return [];
  }
  return files
    .filter((f) => f.endsWith(".md"))
    .sort()
    .reverse()
    .slice(0, limit)
    .map((f) => {
      const body = readTextSafe(path.join(dreamsDir(), f)) || "";
      const date = f.match(/(\d{4}-\d{2}-\d{2})/)?.[1] || null;
      return { name: f, date, body };
    });
}

// ── Scheduled tasks (情绪晚报 etc.): scheduler/tasks.json ────────────────
export interface ScheduledTask {
  id: string;
  name: string;
  enabled: boolean;
  scheduleDesc: string;
  nextRunAt: string | null;
  kind: string;
}

export function listTasks(): ScheduledTask[] {
  const text = readTextSafe(tasksFile());
  if (text == null) return [];
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(text);
  } catch {
    return [];
  }
  const tasks = (data.tasks as Record<string, any>) || {};
  return Object.values(tasks).map((t: any) => {
    const s = t.schedule || {};
    let desc = "—";
    if (s.type === "cron") desc = `Cron: ${s.expression}`;
    else if (s.type === "interval") desc = `每 ${s.seconds}s`;
    else if (s.type === "once") desc = "一次性";
    return {
      id: t.id,
      name: t.name,
      enabled: !!t.enabled,
      scheduleDesc: desc,
      nextRunAt: t.next_run_at || null,
      kind: t.action?.type || "—",
    };
  });
}

// ── User identity: USER.md (name / 称呼) ─────────────────────────────────
export function userNickname(): string | null {
  const text = readTextSafe(userFile());
  if (!text) return null;
  const m =
    text.match(/\*\*称呼\*\*[:：]\s*(.+)/) ||
    text.match(/\*\*姓名\*\*[:：]\s*(.+)/);
  const v = m?.[1]?.trim();
  if (!v || v.startsWith("*(")) return null;
  return v;
}

// ── Aggregate stats ─────────────────────────────────────────────────────
export interface Stats {
  daysActive: number;
  totalMemories: number;
  longTermItems: number;
  dreamCount: number;
  streak: number;
  firstDate: string | null;
  lastDate: string | null;
}

export function computeStats(): Stats {
  const dates = listDailyDates(); // newest first
  const dailies = dates.map(parseDaily).filter((d): d is DailyEntry => !!d);
  const totalDailyBullets = dailies.reduce((n, d) => n + d.bulletCount, 0);
  const longTerm = parseLongTerm().reduce((n, g) => n + g.items.length, 0);

  // streak: consecutive days ending today/most-recent
  let streak = 0;
  if (dates.length) {
    const set = new Set(dates);
    const d = new Date(dates[0] + "T00:00:00");
    while (set.has(d.toISOString().slice(0, 10))) {
      streak++;
      d.setDate(d.getDate() - 1);
    }
  }

  return {
    daysActive: dates.length,
    totalMemories: totalDailyBullets + longTerm,
    longTermItems: longTerm,
    dreamCount: listDreams(999).length,
    streak,
    firstDate: dates.length ? dates[dates.length - 1] : null,
    lastDate: dates.length ? dates[0] : null,
  };
}

// ── Sync cursor for near-real-time 速记同步 ─────────────────────────────
export function syncCursor(): string {
  const parts: string[] = [];
  for (const dir of [memoryDir(), dreamsDir()]) {
    try {
      for (const f of fs.readdirSync(dir)) {
        const st = fs.statSync(path.join(dir, f));
        parts.push(`${f}:${st.mtimeMs}:${st.size}`);
      }
    } catch {
      /* ignore */
    }
  }
  try {
    const st = fs.statSync(memoryIndexFile());
    parts.push(`MEMORY.md:${st.mtimeMs}:${st.size}`);
  } catch {
    /* ignore */
  }
  return parts.sort().join("|");
}
