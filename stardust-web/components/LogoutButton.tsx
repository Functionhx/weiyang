"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }
  return (
    <button
      onClick={logout}
      className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-muted transition hover:text-foreground"
    >
      退出
    </button>
  );
}
