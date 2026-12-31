import { ArrowRight, Code2, Sparkles } from "lucide-react";
import { ProductPreview } from "@/components/xavertise/landing/product-preview";
import { xavertiseConfig } from "@/config/xavertise";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgba(34,211,238,0.16),transparent_60%),radial-gradient(40rem_22rem_at_85%_10%,rgba(163,230,53,0.10),transparent_60%),linear-gradient(to_bottom,#ffffff,#f8fafc)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-16 text-center sm:px-8 sm:pt-28">
        <p className="rise inline-flex items-center gap-2 max-w-full flex-wrap justify-center rounded-full border border-cyan-200/80 text-center bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-800 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Open source · {xavertiseConfig.licence} · In development
        </p>
        <h1 className="rise rise-1 mx-auto mt-7 max-w-4xl text-[2.7rem] leading-[1.05] font-extrabold tracking-tight text-balance text-slate-950 sm:text-7xl">
          Your Business.
          <br />
          <span className="brand-gradient-text">One Clear View.</span>
        </h1>
        <p className="rise rise-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600 sm:text-xl">
          A connected workspace for the moving parts of your business. Bring
          customers, sales, inventory, and operations into one thoughtful
          platform.
        </p>
        <div className="rise rise-3 mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#modules"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-cyan-700"
          >
            Explore the Platform
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={xavertiseConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-900 transition hover:border-slate-400 hover:shadow-md"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            View Source Code
          </a>
        </div>

        <div className="rise rise-3 relative mx-auto mt-16 max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 -top-10 bottom-0 rounded-[3rem] bg-gradient-to-b from-cyan-200/40 via-teal-100/30 to-transparent blur-2xl"
          />
          <div className="relative">
            <ProductPreview compact />
          </div>
        </div>
      </div>
    </section>
  );
}
