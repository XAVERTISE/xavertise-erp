import { Bell, Search, TrendingUp, Package, Users, ShoppingCart } from "lucide-react";
import { XavertiseLogo } from "@/components/xavertise/xavertise-logo";
import { demoStats, demoSalesBars, demoActivities, demoOrders } from "@/data/mock-data";

const statIcons = [TrendingUp, ShoppingCart, Users, Package] as const;

/**
 * Polished dashboard mockup built with CSS/SVG and mock data.
 * This is a product preview illustration — not a live product screenshot.
 */
export function ProductPreview({ compact = false }: { compact?: boolean }) {
  return (
    <figure
      className="card-shadow overflow-hidden rounded-3xl border border-slate-200 bg-white text-left"
      aria-label="XAVERTISE ERP dashboard preview with demo data"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="mx-auto hidden items-center gap-2 rounded-full bg-white px-4 py-1 text-xs text-slate-500 ring-1 ring-slate-200 sm:flex">
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          Search customers, orders, inventory…
        </span>
        <span className="ml-auto flex items-center gap-3 sm:ml-0">
          <Bell className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-[11px] font-bold text-white">
            JS
          </span>
        </span>
      </div>

      <div className="flex">
        {/* Mini sidebar */}
        <div className="hidden w-44 shrink-0 flex-col gap-1 border-r border-slate-100 bg-slate-50/60 p-4 md:flex">
          <XavertiseLogo size={22} className="mb-4" />
          {["Overview", "Customers", "Sales & Orders", "Inventory", "Finance", "Reports"].map(
            (item, i) => (
              <span
                key={item}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium ${
                  i === 0
                    ? "bg-cyan-50 text-cyan-800 ring-1 ring-cyan-100"
                    : "text-slate-500"
                }`}
              >
                {item}
              </span>
            ),
          )}
          <span className="mt-auto rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 p-3 text-[11px] leading-relaxed text-slate-600 ring-1 ring-teal-100">
            Demo preview
            <br />
            Mock data only
          </span>
        </div>

        {/* Main */}
        <div className="min-w-0 flex-1 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-widest text-cyan-700 uppercase">
                Overview
              </p>
              <p className="mt-1 text-lg font-bold tracking-tight text-slate-950">
                Good morning, Jaswinder
              </p>
            </div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-100">
              Preview · demo data
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {demoStats.map((stat, i) => {
              const Icon = statIcons[i];
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_1px_2px_rgba(11,18,32,0.04)]"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-medium text-slate-500">{stat.label}</p>
                    <Icon className="h-4 w-4 text-cyan-600" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-xl font-bold tracking-tight text-slate-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    <span className="font-semibold text-teal-700">{stat.delta}</span>{" "}
                    {stat.note}
                  </p>
                </div>
              );
            })}
          </div>

          <div className={`mt-4 grid gap-3 ${compact ? "" : "lg:grid-cols-5"}`}>
            {/* Sales chart */}
            <div className="rounded-2xl border border-slate-100 p-4 lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">Sales overview</p>
                <span className="text-xs text-slate-500">Last 12 months · demo</span>
              </div>
              <div
                className="mt-4 flex h-28 items-end gap-1.5 sm:gap-2.5"
                role="img"
                aria-label="Demo sales chart trending upward over twelve months"
              >
                {demoSalesBars.map((value, i) => (
                  <div
                    key={i}
                    className="bar-grow flex-1 rounded-t-md bg-gradient-to-t from-cyan-500/70 via-cyan-400 to-teal-300"
                    style={{ height: `${value}%`, animationDelay: `${i * 60}ms` }}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                <span>Jan</span>
                <span>Apr</span>
                <span>Jul</span>
                <span>Oct</span>
                <span>Dec</span>
              </div>
            </div>

            {!compact && (
              <div className="rounded-2xl border border-slate-100 p-4 lg:col-span-2">
                <p className="text-sm font-semibold text-slate-900">Recent activity</p>
                <ul className="mt-3 space-y-3">
                  {demoActivities.map((activity) => (
                    <li key={activity.title} className="flex gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-slate-800">
                          {activity.title}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {activity.detail} · {activity.time}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {!compact && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-100">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Order</th>
                    <th className="px-4 py-2.5 font-semibold">Customer</th>
                    <th className="hidden px-4 py-2.5 font-semibold sm:table-cell">Total</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {demoOrders.map((order) => (
                    <tr key={order.id} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-medium text-slate-900">{order.id}</td>
                      <td className="px-4 py-2.5 text-slate-600">{order.customer}</td>
                      <td className="hidden px-4 py-2.5 text-slate-600 sm:table-cell">
                        {order.total}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 ring-1 ring-cyan-100">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <figcaption className="border-t border-slate-100 bg-slate-50/70 px-5 py-2.5 text-center text-xs text-slate-500">
        Product preview illustration with realistic mock data — not a live dashboard.
      </figcaption>
    </figure>
  );
}
