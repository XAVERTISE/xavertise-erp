import Link from "next/link";
import { GithubIcon } from "@/components/xavertise/github-icon";
import { ArrowRight } from "lucide-react";
import { XavertiseLogo } from "@/components/xavertise/xavertise-logo";
import { xavertiseConfig } from "@/config/xavertise";

export function Navbar() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-slate-200/70">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8"
        aria-label="Main"
      >
        <Link href="/" aria-label="XAVERTISE ERP home" className="shrink-0">
          <XavertiseLogo size={30} />
        </Link>
        <ul className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
          {xavertiseConfig.navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="transition hover:text-slate-950">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <a
            href={xavertiseConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 sm:px-4 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:shadow-sm"
          >
            <GithubIcon />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <Link
            href="/auth/v2/login"
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-2 sm:px-4 text-sm font-semibold text-white transition hover:bg-cyan-700"
          >
            Get started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
