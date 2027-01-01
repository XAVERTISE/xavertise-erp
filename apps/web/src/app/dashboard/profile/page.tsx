import type { Metadata } from "next";
import { Sidebar } from "@/components/xavertise/dashboard/sidebar";
import { Topbar } from "@/components/xavertise/dashboard/topbar";
import { RequireAuth } from "@/components/xavertise/auth/require-auth";
import { ProfileForm } from "@/components/xavertise/dashboard/profile-form";

export const metadata: Metadata = {
  title: "My Profile — XAVERTISE ERP",
  description: "Demo dashboard profile for XAVERTISE ERP. Local state only.",
};

export default function ProfilePage() {
  return (<RequireAuth>
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            My Profile
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Manage your personal information and how it appears across your
            workspace.
          </p>
          <div className="mt-8">
            <ProfileForm />
          </div>
        </main>
      </div>
    </div>
  </RequireAuth>);
}
