"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Starfield from "@/components/Starfield";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr("");
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    setLoading(false);
    if (res.ok) {
      router.replace(next);
      router.refresh();
    } else {
      const d = await res.json().catch(() => ({}));
      setErr(d.error || "登录失败");
    }
  }

  return (
    <form onSubmit={submit} className="card-soft w-full max-w-sm rounded-3xl p-8 text-center">
      <div className="mb-2 font-serif text-3xl gold-text">✦</div>
      <h1 className="font-serif text-2xl font-medium text-ink">进入你的生活手帐</h1>
      <p className="mt-2 text-sm text-ink2">输入口令，连接你的星尘</p>
      <input
        type="password"
        autoFocus
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        placeholder="口令"
        className="mt-6 w-full rounded-xl border border-[var(--border-soft)] bg-warm px-4 py-3 text-center text-ink outline-none focus:border-gold"
      />
      {err && <p className="mt-3 text-sm text-rose-400">{err}</p>}
      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded-xl bg-gold px-4 py-3 font-normal text-white shadow-sm transition hover:bg-goldsoft disabled:opacity-60"
      >
        {loading ? "连接中…" : "连接"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="hero-gradient relative flex min-h-screen items-center justify-center px-6">
      <Starfield />
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
