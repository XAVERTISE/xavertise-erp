'use client';
import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/xavertise/dashboard/sidebar';
import { Topbar } from '@/components/xavertise/dashboard/topbar';
import { RequireAuth } from '@/components/xavertise/auth/require-auth';

const API = 'https://xavertise-erp-api.onrender.com';
async function api(path: string, opts: any = {}) {
  const res = await fetch(API + path, { ...opts, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('erp_token') || ''}` } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
const empty = { name: '', email: '', password: '', phone: '', ownerName: '', website: '', description: '', employeeStrength: '', legalName: '', address: '', logoUrl: '' };
const input = 'w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-cyan-500';

export default function SuperAdminCompaniesPage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [form, setForm] = useState<any>(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load(query = q) {
    try { setCompanies(await api('/admin/companies' + (query ? `?q=${encodeURIComponent(query)}` : ''))); setErr(''); }
    catch (e: any) { setErr(e.message); }
    setLoading(false);
  }
  useEffect(() => { load(''); }, []);

  function set(k: string, v: string) { setForm((f: any) => ({ ...f, [k]: v })); }

  function onLogo(file: File | undefined) {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'].includes(file.type)) { setErr('Logo must be PNG, JPEG, WebP or SVG'); return; }
    if (file.size > 750 * 1024) { setErr('Logo must be under 750KB (stored in database until S3 is added)'); return; }
    const reader = new FileReader();
    reader.onload = () => set('logoUrl', String(reader.result || ''));
    reader.readAsDataURL(file);
  }

  function validate() {
    if (form.name.trim().length < 2) return 'Company name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Valid email is required';
    if (!editing && form.password.length < 8) return 'Password is required (minimum 8 characters)';
    if (editing && form.password && form.password.length < 8) return 'Password must be at least 8 characters';
    if (form.phone.replace(/\D/g, '').length < 7) return 'Valid phone is required';
    if (form.website && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(form.website.trim())) return 'Website must be a valid http(s) URL';
    if (form.employeeStrength !== '' && (!Number.isInteger(Number(form.employeeStrength)) || Number(form.employeeStrength) < 0)) return 'Employee strength must be a whole number';
    return '';
  }

  async function submit(e: any) {
    e.preventDefault();
    const v = validate(); if (v) { setErr(v); return; }
    setSaving(true); setErr(''); setMsg('');
    try {
      const body = { ...form, employeeStrength: form.employeeStrength === '' ? null : Number(form.employeeStrength) };
      if (editing) { await api(`/admin/companies/${editing}`, { method: 'PATCH', body: JSON.stringify(body) }); setMsg('Company updated'); }
      else { await api('/admin/companies', { method: 'POST', body: JSON.stringify(body) }); setMsg('Company created — owner can now log in with the email and password'); }
      setForm(empty); setEditing(null); load();
    } catch (e2: any) { setErr(e2.message); }
    setSaving(false);
  }

  function edit(c: any) {
    setEditing(c.id); setMsg(''); setErr('');
    setForm({ name: c.name || '', email: c.email || '', password: '', phone: c.phone || '', ownerName: c.owner?.fullName || '',
      website: c.website || '', description: c.description || '', employeeStrength: c.employeeStrength ?? '',
      legalName: c.legalName || '', address: c.address || '', logoUrl: c.logoUrl || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function remove(c: any) {
    if (!confirm(`Delete company "${c.name}" and all its users/data? This cannot be undone.`)) return;
    try { await api(`/admin/companies/${c.id}`, { method: 'DELETE' }); setMsg(`Deleted ${c.name}`); load(); }
    catch (e: any) { setErr(e.message); }
  }

  return (
    <RequireAuth>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <Topbar />
          <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8">
            <p className="text-xs font-bold tracking-[0.18em] text-cyan-700 uppercase">Super Admin</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-950">Companies</h1>
            <p className="mt-2 text-slate-600">Create and manage tenant companies. Name, email, password and phone are mandatory. The email + password become the company owner login.</p>
            {err && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
            {msg && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{msg}</p>}

            <form onSubmit={submit} className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-bold text-slate-950">{editing ? 'Edit company' : 'Create company'}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm">Company name *<input required value={form.name} onChange={(e) => set('name', e.target.value)} className={input} placeholder="Acme Manufacturing" /></label>
                <label className="text-sm">Owner name<input value={form.ownerName} onChange={(e) => set('ownerName', e.target.value)} className={input} placeholder="Full name" /></label>
                <label className="text-sm">Email *<input required type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={input} placeholder="owner@company.com" /></label>
                <label className="text-sm">Phone *<input required type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={input} placeholder="+1 514 555 0100" /></label>
                <label className="text-sm">{editing ? 'New password (leave blank to keep)' : 'Password *'}<input required={!editing} type="password" minLength={8} value={form.password} onChange={(e) => set('password', e.target.value)} className={input} placeholder="Minimum 8 characters" /></label>
                <label className="text-sm">Website<input type="url" value={form.website} onChange={(e) => set('website', e.target.value)} className={input} placeholder="https://company.com" /></label>
                <label className="text-sm">Employee strength<input type="number" min="0" value={form.employeeStrength} onChange={(e) => set('employeeStrength', e.target.value)} className={input} placeholder="25" /></label>
                <label className="text-sm">Legal name<input value={form.legalName} onChange={(e) => set('legalName', e.target.value)} className={input} /></label>
                <label className="text-sm sm:col-span-2">Address<input value={form.address} onChange={(e) => set('address', e.target.value)} className={input} /></label>
                <label className="text-sm sm:col-span-2">Description<textarea value={form.description} onChange={(e) => set('description', e.target.value)} className={input} rows={3} placeholder="What does this company do?" /></label>
                <div className="text-sm sm:col-span-2">
                  <span className="block">Company logo</span>
                  <div className="mt-2 flex items-center gap-4">
                    {form.logoUrl ? <img src={form.logoUrl} alt="Company logo preview" className="h-16 w-16 rounded-xl object-contain ring-1 ring-slate-200" /> : <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100 text-xs text-slate-500">No logo</span>}
                    <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(e) => onLogo(e.target.files?.[0])} className="text-sm" />
                    {form.logoUrl && <button type="button" onClick={() => set('logoUrl', '')} className="text-sm font-medium text-red-600">Remove</button>}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">PNG/JPEG/WebP/SVG, under 750KB. Stored in the database for now; S3 comes in the AWS module.</p>
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <button disabled={saving} className="rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{saving ? 'Saving…' : editing ? 'Save changes' : 'Create company'}</button>
                {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm">Cancel</button>}
              </div>
            </form>

            <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-bold text-slate-950">All companies ({companies.length})</h2>
                <div className="flex gap-2">
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
                  <button onClick={() => load()} className="rounded-xl bg-slate-900 px-4 py-2 text-sm text-white">Search</button>
                </div>
              </div>
              {loading ? <p className="mt-4 text-slate-500">Loading…</p> : companies.length === 0 ? <p className="mt-4 text-sm text-slate-500">No companies found.</p> : (
                <ul className="mt-4 divide-y divide-slate-100">
                  {companies.map((c) => (
                    <li key={c.id} className="flex flex-wrap items-center gap-4 py-4">
                      {c.logoUrl ? <img src={c.logoUrl} alt={`${c.name} logo`} className="h-12 w-12 rounded-xl object-contain ring-1 ring-slate-200" /> : <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 font-extrabold text-white">{c.name?.[0] || 'C'}</span>}
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-950">{c.name} <span className="text-xs font-medium text-slate-400">/{c.slug}</span></p>
                        <p className="truncate text-sm text-slate-500">{c.email || 'No email'} · {c.phone || 'No phone'}{c.website ? ` · ${c.website}` : ''}</p>
                        <p className="truncate text-sm text-slate-500">{c.description || 'No description'}{c.employeeStrength != null ? ` · ${c.employeeStrength} employees` : ''} · {c.userCount} user(s) · Owner: {c.owner?.fullName || '-'} ({c.owner?.role || '-'})</p>
                      </div>
                      <button onClick={() => edit(c)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium">Edit</button>
                      <button onClick={() => remove(c)} className="rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600">Delete</button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </main>
        </div>
      </div>
    </RequireAuth>
  );
}
