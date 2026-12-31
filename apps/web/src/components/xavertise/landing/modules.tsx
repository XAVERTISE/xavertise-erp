import {
  Users,
  ShoppingCart,
  Package,
  Factory,
  Wallet,
  UserRound,
  Check,
} from "lucide-react";
import { erpModules } from "@/data/mock-data";

const moduleIcons = [Users, ShoppingCart, Package, Factory, Wallet, UserRound] as const;

export function Modules() {
  return (
    <section id="modules" className="scroll-mt-24 bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-cyan-700 uppercase">
            Modules
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-balance text-slate-950 sm:text-5xl">
            Planned modules, honestly labelled
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            These modules describe the product direction. They are planned and
            in development — not yet production-ready — and will be built in
            the open, one finishable piece at a time.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {erpModules.map((mod, i) => {
            const Icon = moduleIcons[i];
            return (
              <article
                key={mod.name}
                className="lift card-shadow flex flex-col rounded-3xl border border-slate-200/80 bg-white p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 text-white shadow-md shadow-cyan-500/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
                    {mod.status}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950">
                  {mod.name}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">{mod.description}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
                  {mod.points.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
