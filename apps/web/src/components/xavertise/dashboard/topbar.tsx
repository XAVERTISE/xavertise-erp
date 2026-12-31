import { Bell, ChevronRight, Search } from "lucide-react";
import { demoProfile } from "@/data/mock-data";

export function Topbar() {
  return (
    <header className="glass sticky top-0 z-40 border-b border-slate-200/80">
      <div className="flex h-16 items-center gap-4 px-5 pl-20 sm:px-8 lg:pl-8">
        <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm sm:flex">
          <span className="text-slate-500">Dashboard</span>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-slate-950">
            My Profile
          </span>
        </nav>

        <div className="relative ml-auto hidden w-full max-w-xs md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search… (demo)"
            aria-label="Search (demo)"
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm shadow-sm transition outline-none placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications (demo, 3 unread)"
          className="relative ml-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 md:ml-0"
        >
          <Bell className="h-5 w-5 text-slate-700" aria-hidden="true" />
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-cyan-500 ring-2 ring-white" />
        </button>

        <div className="flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-sm font-bold text-white">
            JS
          </span>
          <span className="hidden xl:block">
            <span className="block text-sm leading-tight font-bold text-slate-950">
              {demoProfile.displayName}
            </span>
            <span className="block text-xs leading-tight text-slate-500">{demoProfile.company}</span>
          </span>
        </div>
      </div>
    </header>
  );
}
