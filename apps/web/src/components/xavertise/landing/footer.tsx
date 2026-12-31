import Link from "next/link";
import { GithubIcon } from "@/components/xavertise/github-icon";
import { Download, HeartHandshake } from "lucide-react";
import { XavertiseLogo } from "@/components/xavertise/xavertise-logo";
import { xavertiseConfig } from "@/config/xavertise";

export function Footer() {
  const { downloadUrl, supportUrl } = xavertiseConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <XavertiseLogo size={34} />
            <p className="mt-4 max-w-sm leading-relaxed text-slate-600">
              {xavertiseConfig.productName} — a connected, open-source
              workspace for the moving parts of your business.
            </p>
            <p className="mt-3 text-xs font-semibold tracking-[0.25em] text-slate-500">
              {xavertiseConfig.tagline}
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-600">
            <a href="#overview" className="transition hover:text-slate-950">Overview</a>
            <a href="#modules" className="transition hover:text-slate-950">Modules</a>
            <a href="#open-source" className="transition hover:text-slate-950">Open Source</a>
            <Link href="/auth/v2/login" className="transition hover:text-slate-950">
              Sign in (demo)
            </Link>
            <Link href="/dashboard/profile" className="transition hover:text-slate-950">
              Profile (demo)
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-8">
          <a
            href={xavertiseConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
          >
            <GithubIcon />
            GitHub
          </a>
          {supportUrl ? (
            <a
              href={supportUrl}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Support the project
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2 text-sm font-medium text-slate-500">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Support the project — link coming soon
            </span>
          )}
          {downloadUrl ? (
            <a
              href={downloadUrl}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-4 py-2 text-sm font-medium text-slate-500">
              <Download className="h-4 w-4" aria-hidden="true" />
              Download — with first release
            </span>
          )}
          <p className="ml-auto text-sm text-slate-500">
            © {year} XAVERTISE. Licensed under {xavertiseConfig.licence}.
          </p>
        </div>
      </div>
    </footer>
  );
}
