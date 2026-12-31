import type { Metadata } from "next";
import { BrandingPanel } from "@/components/xavertise/auth/branding-panel";
import { LoginForm } from "@/components/xavertise/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in — XAVERTISE ERP",
  description: "Frontend-only login demonstration for XAVERTISE ERP.",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen overflow-x-clip lg:grid-cols-[45%_55%]">
      <BrandingPanel />
      <section className="flex min-w-0 items-center justify-center bg-white px-6 py-12 sm:px-10 lg:py-16">
        <LoginForm />
      </section>
    </main>
  );
}
