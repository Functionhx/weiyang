"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * Polls /api/latest every ~5s (paused when tab hidden). When the file cursor
 * changes (e.g. you sent "记一下…" in WeChat → CowAgent wrote a memory),
 * refreshes the dashboard and flashes a 速记同步 badge.
 */
export default function SyncWatcher({ initialCursor }: { initialCursor: string }) {
  const router = useRouter();
  const cursor = useRef(initialCursor);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let alive = true;

    async function tick() {
      if (!document.hidden) {
        try {
          const r = await fetch("/api/latest", { cache: "no-store" });
          const d = await r.json();
          if (alive && d.cursor && d.cursor !== cursor.current) {
            cursor.current = d.cursor;
            setFlash(true);
            router.refresh();
            setTimeout(() => alive && setFlash(false), 4000);
          }
        } catch {
          /* ignore */
        }
      }
      timer = setTimeout(tick, 5000);
    }
    timer = setTimeout(tick, 5000);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-30 rounded-full border border-gold/40 bg-cream px-4 py-2 text-sm text-gold shadow-md backdrop-blur transition-all ${
        flash ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      ✦ 刚刚同步了一条新记忆
    </div>
  );
}
