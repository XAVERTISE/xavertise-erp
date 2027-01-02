'use client';
import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/xavertise/dashboard/sidebar';
import { Topbar } from '@/components/xavertise/dashboard/topbar';
import { RequireAuth } from '@/components/xavertise/auth/require-auth';

const API = 'https://xavertise-erp-api.onrender.com';
async function api(path: string, opts: any = {}) {
  const res = await fetch(API + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('erp_token') || ''}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export default function OrganizationPage() {
  const [company, setCompany] = useState<any>(null);
  const [branches, setBranches] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [branchName, setBranchName] = useState('');
  const [deptName, setDeptName] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const [c, b, d, u, r] = await Promise.all([
        api('/organization'), api('/organization/branches'), api('/organization/departments'),
        api('/organization/users'), api('/organization/roles'),
      ]);
      setCompany(c); setBranches(b); setDepartments(d); setUsers(u); setRoles(r);
    } catch (e: any) { setMsg(e.message); }
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function addBranch() {
    if (!branchName.trim()) return;
    try { await api('/organization/branches', { method: 'POST', body: JSON.stringify({ name: branchName }) }); setBranchName(''); load(); }
    catch (e: any) { setMsg(e.message); }
  }
  async function addDept() {
    if (!deptName.trim()) return;
    try { await api('/organization/departments', { method: 'POST', body: JSON.stringify({ name: deptName }) }); setDeptName(''); load(); }
    catch (e: any) { setMsg(e.message); }
  }

  return (
    <RequireAuth>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Topbar />
          <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">Organization</h1>
            <p className="mt-2 text-slate-600">Company profile, branches, departments, users and roles — live from your company data.</p>
            {msg && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
            {loading ? <p className="mt-8 text-slate-500">Loading…</p> : (
              <div className="mt-8 grid gap-6">
                <section className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-bold">{company?.name || 'Company'}</h2>
                  <p className="text-sm text-slate-500">{company?.slug} · {company?.timezone} · {company?.currency}</p>
                </section>
                <section className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-bold">Branches ({branches.length})</h2>
                  {branches.length === 0 && <p className="mt-2 text-sm text-slate-500">No branches yet.</p>}
                  <ul className="mt-2 text-sm">{branches.map((b) => <li key={b.id}>{b.name}{b.city ? ` — ${b.city}` : ''}</li>)}</ul>
                  <div className="mt-4 flex gap-2">
                    <input value={branchName} onChange={(e) => setBranchName(e.target.value)} placeholder="Branch name" className="rounded border px-3 py-2 text-sm" />
                    <button onClick={addBranch} className="rounded bg-slate-900 px-4 py-2 text-sm text-white">Add branch</button>
                  </div>
                </section>
                <section className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-bold">Departments ({departments.length})</h2>
                  {departments.length === 0 && <p className="mt-2 text-sm text-slate-500">No departments yet.</p>}
                  <ul className="mt-2 text-sm">{departments.map((d) => <li key={d.id}>{d.name}</li>)}</ul>
                  <div className="mt-4 flex gap-2">
                    <input value={deptName} onChange={(e) => setDeptName(e.target.value)} placeholder="Department name" className="rounded border px-3 py-2 text-sm" />
                    <button onClick={addDept} className="rounded bg-slate-900 px-4 py-2 text-sm text-white">Add department</button>
                  </div>
                </section>
                <section className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-bold">Users ({users.length})</h2>
                  <ul className="mt-2 text-sm">{users.map((u) => <li key={u.id}>{u.fullName} — {u.email} ({u.role}){u.isActive ? '' : ' · inactive'}</li>)}</ul>
                </section>
                <section className="rounded-2xl bg-white p-6 shadow-sm">
                  <h2 className="font-bold">Roles ({roles.length})</h2>
                  <ul className="mt-2 text-sm">{roles.map((r) => <li key={r.id}>{r.name} — {r.permissions?.length || 0} permissions</li>)}</ul>
                </section>
              </div>
            )}
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
