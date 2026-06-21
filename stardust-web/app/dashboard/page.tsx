import SyncWatcher from "@/components/SyncWatcher";
import {
  computeStats,
  parseLongTerm,
  recentDailies,
  listDreams,
  listTasks,
  userNickname,
  syncCursor,
} from "@/lib/memory";

export const dynamic = "force-dynamic";

function fmtTime(iso: string | null): string {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return sameDay ? `今天 ${hh}:${mm}` : `${d.getMonth() + 1}月${d.getDate()}日 ${hh}:${mm}`;
  } catch {
    return iso;
  }
}

export default function Dashboard() {
  const name = userNickname();
  const stats = computeStats();
  const longTerm = parseLongTerm();
  const dailies = recentDailies(14);
  const dreams = listDreams(8);
  const tasks = listTasks();
  const cursor = syncCursor();

  return (
    <div className="space-y-10">
      <SyncWatcher initialCursor={cursor} />

      {/* Greeting */}
      <section>
        <h1 className="font-serif text-3xl font-medium text-ink">
          {name ? `${name}，` : ""}你和星尘的故事
        </h1>
        <p className="mt-2 text-ink2">这里收着你们相处的每一个瞬间 ✦</p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="相伴天数" value={stats.daysActive} />
        <Stat label="记忆碎片" value={stats.totalMemories} />
        <Stat label="连续天数" value={stats.streak} suffix="天" />
        <Stat label="星尘的梦" value={stats.dreamCount} />
      </section>

      {/* Scheduled — 情绪晚报 */}
      {tasks.length > 0 && (
        <section className="card-soft rounded-3xl p-6">
          <h2 className="font-serif text-lg font-medium text-ink">🌙 主动陪伴</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {tasks.map((t) => (
              <li key={t.id} className="flex items-center justify-between text-ink2">
                <span>
                  {t.enabled ? "✦" : "○"} {t.name}
                </span>
                <span className="gold-text">下次 {fmtTime(t.nextRunAt)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Long-term memory */}
      {longTerm.length > 0 && (
        <section>
          <h2 className="mb-4 font-serif text-lg font-medium text-ink">✨ 星尘记得的事</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {longTerm.map((g) => (
              <div key={g.title} className="card-soft rounded-3xl p-5">
                <h3 className="font-serif font-medium text-gold">{g.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink2">
                  {g.items.map((it, i) => (
                    <li key={i}>· {it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Timeline */}
      <section>
        <h2 className="mb-4 font-serif text-lg font-medium text-ink">📓 时光手帐</h2>
        {dailies.length === 0 ? (
          <p className="card-soft rounded-3xl p-6 text-sm text-ink2">
            还没有每日记录。多和星尘聊聊，它会把每天的点滴整理到这里——也可以在微信里对它说「记一下…」。
          </p>
        ) : (
          <div className="space-y-5">
            {dailies.map((d) => (
              <div key={d.date} className="card-soft rounded-3xl p-6">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="font-serif font-medium text-gold">{d.date}</h3>
                  <span className="text-xs text-ink3">{d.bulletCount} 条</span>
                </div>
                <div className="space-y-4">
                  {d.blocks.map((b, i) => (
                    <div key={i}>
                      <p className="text-xs uppercase tracking-wide text-ink3">
                        {b.kind}
                        {b.time ? ` · ${b.time}` : ""}
                      </p>
                      <ul className="mt-1.5 space-y-1 text-sm text-ink">
                        {b.bullets.map((x, j) => (
                          <li key={j} className="leading-relaxed">
                            · {x}
                          </li>
                        ))}
                        {b.prose.map((x, j) => (
                          <li key={`p${j}`} className="leading-relaxed text-ink2">
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Dreams / 情绪晚报 */}
      {dreams.length > 0 && (
        <section>
          <h2 className="mb-4 font-serif text-lg font-medium text-ink">💭 星尘的梦</h2>
          <div className="space-y-4">
            {dreams.map((dr) => (
              <div key={dr.name} className="card-soft rounded-3xl p-6">
                <h3 className="font-serif font-medium text-gold">{dr.date || dr.name}</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink2">
                  {dr.body.replace(/^#.*\n/, "").trim()}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="pt-6 text-center text-xs text-ink3">
        数据全部来自你本机的 ~/cow · 只属于你
      </footer>
    </div>
  );
}

function Stat({ label, value, suffix }: { label: string; value: number; suffix?: string }) {
  return (
    <div className="card-soft rounded-3xl p-5 text-center">
      <div className="font-serif text-3xl font-semibold gold-text">
        {value}
        {suffix && <span className="text-base font-normal text-ink3"> {suffix}</span>}
      </div>
      <div className="mt-1 text-xs text-ink3">{label}</div>
    </div>
  );
}
