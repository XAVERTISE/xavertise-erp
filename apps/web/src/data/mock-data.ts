/**
 * Demo / mock data for the frontend preview.
 * Nothing here is connected to a backend, database or API.
 */

export type ErpModule = {
  name: string;
  description: string;
  status: "Planned";
  points: string[];
};

export const erpModules: ErpModule[] = [
  {
    name: "CRM",
    description:
      "Keep every customer, conversation and follow-up in one calm, searchable place.",
    status: "Planned",
    points: ["Contacts & companies", "Activity timeline", "Follow-up reminders"],
  },
  {
    name: "Sales & Orders",
    description:
      "From quote to confirmed order, see exactly what was promised and what is next.",
    status: "Planned",
    points: ["Quotes & orders", "Order status", "Customer history"],
  },
  {
    name: "Inventory Management",
    description:
      "Know what you have, where it is, and when it is time to reorder — before you run out.",
    status: "Planned",
    points: ["Stock levels", "Low-stock alerts", "Locations"],
  },
  {
    name: "Manufacturing",
    description:
      "Plan production runs with clear materials, steps and completion tracking.",
    status: "Planned",
    points: ["Production orders", "Bill of materials", "Work in progress"],
  },
  {
    name: "Finance",
    description:
      "Invoices, payments and cash flow presented plainly, without spreadsheet archaeology.",
    status: "Planned",
    points: ["Invoices", "Payments", "Cash-flow view"],
  },
  {
    name: "Human Resources",
    description:
      "People, roles and time — the human side of the business, organised with care.",
    status: "Planned",
    points: ["Employee records", "Roles & access", "Time & leave"],
  },
];

export const demoStats = [
  { label: "Revenue (demo)", value: "$128,430", delta: "+12.4%", note: "vs last month" },
  { label: "Open orders", value: "86", delta: "+8", note: "this week" },
  { label: "Active customers", value: "1,284", delta: "+46", note: "this month" },
  { label: "Inventory health", value: "94%", delta: "6 items low", note: "needs attention" },
] as const;

export const demoSalesBars = [42, 55, 48, 62, 58, 71, 66, 80, 74, 88, 83, 96] as const;

export const demoActivities = [
  { title: "Order #1042 confirmed", detail: "Northwind Traders · $4,820", time: "12 min ago" },
  { title: "New customer added", detail: "Atelier Marchand · Montréal", time: "48 min ago" },
  { title: "Inventory received", detail: "240 units · Warehouse A", time: "2 hrs ago" },
  { title: "Invoice #2210 paid", detail: "Daman Construction · $2,150", time: "Yesterday" },
] as const;

export const demoOrders = [
  { id: "#1042", customer: "Northwind Traders", total: "$4,820", status: "Confirmed" },
  { id: "#1041", customer: "Atelier Marchand", total: "$1,340", status: "In progress" },
  { id: "#1040", customer: "Harbor Supply Co.", total: "$7,905", status: "Shipped" },
] as const;

export type DemoProfile = {
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  phone: string;
  company: string;
  location: string;
  role: string;
  about: string;
};

export const demoProfile: DemoProfile = {
  firstName: "Jaswinder",
  lastName: "Singh",
  displayName: "Jaswinder Singh",
  email: "info@xavertise.com",
  phone: "+1 819-513-1646",
  company: "XAVERTISE",
  location: "Montréal, Québec",
  role: "Owner / Administrator",
  about:
    "Building XAVERTISE ERP in the open — a connected workspace for customers, sales, inventory and operations.",
};
