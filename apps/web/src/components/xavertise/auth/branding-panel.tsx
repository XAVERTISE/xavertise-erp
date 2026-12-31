import Link from "next/link";
import { XavertiseLogo } from "@/components/xavertise/xavertise-logo";
import { xavertiseConfig } from "@/config/xavertise";

/**
 * Dark navy branding panel for the split-screen login.
 * Layout concept inspired by modern admin templates; original code and artwork.
 */
export function BrandingPanel() {
  return (
    <section className="relative flex min-w-0 flex-col overflow-hidden bg-[#071426] px-6 py-8 text-white sm:px-10 lg:min-h-screen lg:px-12 lg:py-10">
      {/* Abstract geometric decoration */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(36rem_22rem_at_15%_0%,rgba(34,211,238,0.30),transparent_60%),radial-gradient(28rem_20rem_at_95%_95%,rgba(163,230,53,0.16),transparent_60%)]" />
        <svg
          className="absolute -right-24 -bottom-24 h-96 w-96 opacity-25"
          viewBox="0 0 200 200"
          fill="none"
        >
          <defs>
            <linearGradient id="login-geo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2dd4bf" />
              <stop offset=".55" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#a3e635" />
            </linearGradient>
          </defs>
          <path
            d="M40 30 L160 170 M160 30 L40 170"
            stroke="url(#login-geo)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="86" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
          <circle cx="100" cy="100" r="62" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </svg>
        <div className="absolute top-1/3 -left-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute top-1/3 -left-8 h-64 w-64 rounded-full border border-cyan-300/15" />
      </div>

      <div className="relative">
        <Link href="/" aria-label="Back to XAVERTISE ERP home">
          <XavertiseLogo tone="dark" size={36} />
        </Link>
      </div>

      <div className="relative mt-10 max-w-md lg:mt-auto lg:mb-10">
        <p className="text-xs font-bold tracking-[0.3em] text-cyan-300">
          {xavertiseConfig.brandPhrase}
        </p>
        <h1 className="mt-4 text-[2.1rem] leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
          Make room for what&apos;s next.
        </h1>
        <p className="mt-4 leading-relaxed text-slate-300">
          Customers, sales, inventory and operations — one connected
          workspace, built in the open under {xavertiseConfig.licence}.
        </p>
        <p className="mt-8 hidden text-xs font-semibold tracking-[0.25em] text-slate-400 lg:block">
          {xavertiseConfig.tagline}
        </p>
      </div>
    </section>
  );
}
