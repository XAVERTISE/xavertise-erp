import { Layers, Eye, Workflow } from "lucide-react";
import { ProductPreview } from "@/components/xavertise/landing/product-preview";

const principles = [
  {
    icon: Layers,
    title: "Everything connected",
    text: "Customers, orders, stock and money stop living in separate spreadsheets and start informing each other.",
  },
  {
    icon: Eye,
    title: "Clarity over clutter",
    text: "A calm interface that surfaces what needs attention today — and quietly keeps the rest within reach.",
  },
  {
    icon: Workflow,
    title: "Built in the open",
    text: "Developed publicly, module by module, so the roadmap, decisions and code are visible to everyone.",
  },
] as const;

export function Overview() {
  return (
    <section id="overview" className="scroll-mt-24 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-cyan-700 uppercase">
            Overview
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-balance text-slate-950 sm:text-5xl">
            One platform for the whole operation
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Growing businesses end up stitching together a CRM here, a
            spreadsheet there, and memory everywhere else. XAVERTISE ERP aims
            to replace that patchwork with a single, thoughtful workspace —
            designed carefully, and honest about what is built and what is
            still planned.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {principles.map((item) => (
            <article
              key={item.title}
              className="lift card-shadow rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50 p-7"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/15 to-cyan-400/15 text-cyan-700 ring-1 ring-cyan-100">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>

        {/* Product showcase */}
        <div className="mt-24 grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-cyan-700 uppercase">
              Product showcase
            </p>
            <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-balance text-slate-950 sm:text-4xl">
              The day at a glance, without the noise
            </h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              Revenue, open orders, customers and inventory health — with
              recent activity and order status close by. This preview uses
              realistic mock data to show the intended experience while the
              modules are being built.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              {[
                "Revenue and sales trends in one view",
                "Orders, customers and stock indicators together",
                "Recent activity that explains what changed",
              ].map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <ProductPreview />
        </div>
      </div>
    </section>
  );
}
