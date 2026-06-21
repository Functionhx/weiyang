import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen warm-gradient">
      <header className="sticky top-0 z-20 border-b border-[var(--border-soft)] bg-[var(--warm-white)]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="font-serif text-lg font-medium gold-text">
            ✦ 生活手帐
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-ink2 transition hover:text-gold">
              首页
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
