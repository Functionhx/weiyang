import os from "node:os";
import path from "node:path";
import fs from "node:fs";

/**
 * Resolve the CowAgent workspace root. Mirrors CowAgent's `agent_workspace`
 * (default ~/cow). Override with COW_WORKSPACE in .env.local.
 */
export function workspaceRoot(): string {
  const raw = process.env.COW_WORKSPACE || "~/cow";
  const expanded = raw.startsWith("~")
    ? path.join(os.homedir(), raw.slice(1))
    : raw;
  return path.resolve(expanded);
}

export const memoryDir = () => path.join(workspaceRoot(), "memory");
export const dreamsDir = () => path.join(memoryDir(), "dreams");
export const memoryIndexFile = () => path.join(workspaceRoot(), "MEMORY.md");
export const userFile = () => path.join(workspaceRoot(), "USER.md");
export const agentFile = () => path.join(workspaceRoot(), "AGENT.md");
export const tasksFile = () => path.join(workspaceRoot(), "scheduler", "tasks.json");

/**
 * Join a relative path under `base` and guarantee the result stays inside
 * `base` (defends against path traversal). Returns null if outside.
 * Mirrors the realpath check in CowAgent's agent/memory/service.py:_resolve_path.
 */
export function safeJoin(base: string, ...parts: string[]): string | null {
  const target = path.resolve(base, ...parts);
  const rel = path.relative(base, target);
  if (rel.startsWith("..") || path.isAbsolute(rel)) return null;
  return target;
}

export function readTextSafe(file: string): string | null {
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
}
