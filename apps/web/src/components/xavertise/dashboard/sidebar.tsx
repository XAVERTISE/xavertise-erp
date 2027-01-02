"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  Package,
  BarChart3,
  UserRound,
  Settings,
  Building2,
  ShieldCheck,
  LifeBuoy,
  ChevronsUpDown,
  Menu,
  X,
} from "lucide-react";
import { XavertiseLogo } from "@/components/xavertise/xavertise-logo";
import { demoProfile } from "@/data/mock-data";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, href: "/", active: false },
  { label: "Customers", icon: Users, href: "#", active: false },
  { label: "Inventory", icon: Package, href: "#", active: false },
  { label: "Reports", icon: BarChart3, href: "#", active: false },
  { label: "Organization", icon: Building2, href: "/dashboard/organization", active: false },
  { label: "My Profile", icon: UserRound, href: "/dashboard/profile", active: false },
  { label: "Settings", icon: Settings, href: "#", active: false },
] as const;

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("erp_token");
    if (!token) return;
    fetch("https://xavertise-erp-api.onrender.com/auth/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setIsSuperAdmin(!!d?.user?.isSuperAdmin))
      .catch(() => {});
  }, []);
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-6 pb-4">
        <Link href="/" aria-label="XAVERTISE ERP home" onClick={onNavigate}>
          <XavertiseLogo size={30} />
        </Link>
        <button
          type="button"
          className="mt-6 flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm transition hover:border-slate-300"
          aria-label="Workspace selector (demo)"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 text-sm font-extrabold text-white">
              X
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-950">XAVERTISE</span>
              <span className="block text-xs text-slate-500">Demo workspace</span>
            </span>
          </span>
          <ChevronsUpDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Dashboard" className="flex-1 px-3">
        <p className="px-3 pt-2 pb-2 text-[11px] font-bold tracking-[0.18em] text-slate-400 uppercase">
          Workspace
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  pathname === item.href
                    ? "bg-cyan-50 text-cyan-900 ring-1 ring-cyan-100"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <item.icon
                  className={`h-5 w-5 ${pathname === item.href ? "text-cyan-700" : "text-slate-400"}`}
                  aria-hidden="true"
                />
                {item.label}
                {item.href === "#" && (
                  <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                    Soon
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {isSuperAdmin && (
          <>
            <p className="px-3 pt-7 pb-2 text-[11px] font-bold tracking-[0.18em] text-slate-400 uppercase">
              Super Admin
            </p>
            <ul className="space-y-1">
              <li>
                <Link href="/dashboard/super-admin/companies" onClick={onNavigate}
                  aria-current={pathname === "/dashboard/super-admin/companies" ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${pathname === "/dashboard/super-admin/companies" ? "bg-cyan-50 text-cyan-900 ring-1 ring-cyan-100" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"}`}>
                  <ShieldCheck className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                  Companies
                </Link>
              </li>
            </ul>
          </>
        )}

        <p className="px-3 pt-7 pb-2 text-[11px] font-bold tracking-[0.18em] text-slate-400 uppercase">
          Help
        </p>
        <a
          href="https://github.com/XAVERTISE/xavertise-erp"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
        >
          <LifeBuoy className="h-5 w-5 text-slate-400" aria-hidden="true" />
          Help &amp; community
        </a>
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-sm font-bold text-white">
            JS
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-950">{demoProfile.displayName}</p>
            <p className="truncate text-xs text-slate-500">{demoProfile.role}</p>
          </div>
        </div>
      <button onClick={()=>{localStorage.removeItem("erp_token");location.href="/auth/v2/login"}} className="mt-3 w-full rounded-xl bg-slate-950 p-2 text-white">Logout</button></div></div>);
}

/**
 * Dashboard sidebar: fixed on desktop, collapsible drawer on mobile.
 * Structure inspired by modern shadcn-style dashboards; original code.
 */
export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        className="fixed top-4 left-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white shadow-md lg:hidden"
      >
        <Menu className="h-5 w-5 text-slate-800" aria-hidden="true" />
      </button>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-slate-50 shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white shadow ring-1 ring-slate-200"
            >
              <X className="h-4 w-4 text-slate-800" aria-hidden="true" />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-slate-200 bg-slate-50 lg:block">
        <SidebarContent />
      </aside>
    </>
  );
}
