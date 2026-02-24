import type { ReactNode } from "react";
import Link from "next/link";
import { Calendar, Settings } from "lucide-react";

export default function DashboardLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-slate-50">
      <aside className="flex w-60 flex-col border-r border-slate-200 bg-white px-4 py-6">
        <div className="mb-8">
          <span className="text-sm font-semibold tracking-tight text-slate-900">
            Barber Dashboard
          </span>
        </div>

        <nav className="space-y-1 text-sm">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 transition hover:bg-slate-100"
          >
            <Calendar className="h-4 w-4" />
            <span>Calendar</span>
          </Link>
          <Link
            href="/settings"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-slate-700 transition hover:bg-slate-100"
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </Link>
        </nav>
      </aside>

      <section className="flex-1 px-6 py-6">{children}</section>
    </main>
  );
}

