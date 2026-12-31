"use client";

import { useState, type FormEvent } from "react";
import {
  Pencil,
  Save,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  BellRing,
  SlidersHorizontal,
  Camera,
} from "lucide-react";
import { demoProfile, type DemoProfile } from "@/data/mock-data";

type FieldConfig = {
  key: keyof DemoProfile;
  label: string;
  type?: string;
  autoComplete?: string;
  span?: boolean;
};

const fields: FieldConfig[] = [
  { key: "firstName", label: "First name", autoComplete: "given-name" },
  { key: "lastName", label: "Last name", autoComplete: "family-name" },
  { key: "displayName", label: "Display name", autoComplete: "name" },
  { key: "email", label: "Email address", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { key: "company", label: "Company", autoComplete: "organization" },
  { key: "location", label: "Location" },
  { key: "role", label: "Role" },
];

/**
 * Editable demo profile. Changes live in local React state only —
 * no database or API integration.
 */
export function ProfileForm() {
  const [profile, setProfile] = useState<DemoProfile>(demoProfile);
  const [draft, setDraft] = useState<DemoProfile>(demoProfile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function startEditing() {
    setDraft(profile);
    setEditing(true);
    setMessage(null);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfile(draft);
    setEditing(false);
    setMessage("Profile saved locally in this demo. No data was sent to a server.");
  }

  function handleReset() {
    setProfile(demoProfile);
    setDraft(demoProfile);
    setEditing(false);
    setMessage("Demo profile reset to the original sample data.");
  }

  const initials =
    `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase() || "X";

  return (
    <div className="space-y-6">
      {/* Profile card */}
      <section
        aria-labelledby="profile-card-heading"
        className="card-shadow overflow-hidden rounded-3xl border border-slate-200 bg-white"
      >
        <div className="h-24 bg-gradient-to-r from-teal-400/70 via-cyan-400/70 to-lime-300/70 sm:h-28" />
        <div className="px-6 pb-7 sm:px-8">
          <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-400 to-cyan-500 text-2xl font-extrabold text-white ring-4 ring-white">
                {initials}
                <span
                  className="absolute -right-1.5 -bottom-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-600 shadow ring-1 ring-slate-200"
                  title="Avatar upload coming soon"
                >
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
              <div className="min-w-0 pb-1 pt-10 sm:pt-12">
                <h2 id="profile-card-heading" className="text-xl font-extrabold tracking-tight text-slate-950">
                  {profile.displayName}
                </h2>
                <p className="text-sm break-words text-slate-500">
                  {profile.role} · {profile.company} · {profile.location}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-100">
              Demo data
            </span>
          </div>

          <form onSubmit={handleSave} className="mt-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`profile-${field.key}`}
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`profile-${field.key}`}
                    name={field.key}
                    type={field.type ?? "text"}
                    autoComplete={field.autoComplete}
                    value={editing ? draft[field.key] : profile[field.key]}
                    disabled={!editing}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, [field.key]: event.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 shadow-sm transition outline-none placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label
                  htmlFor="profile-about"
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  About / biography
                </label>
                <textarea
                  id="profile-about"
                  name="about"
                  rows={3}
                  value={editing ? draft.about : profile.about}
                  disabled={!editing}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, about: event.target.value }))
                  }
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 shadow-sm transition outline-none placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100 disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-600"
                />
              </div>
            </div>

            {message && (
              <p
                role="status"
                className="mt-6 flex gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm leading-relaxed text-teal-950"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                {message}
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {!editing ? (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-cyan-700"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  Edit profile
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white shadow-lg shadow-slate-950/10 transition hover:bg-cyan-700"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save changes
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:border-slate-400 hover:shadow-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset demo
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Additional sections */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: "Account security",
            text: "Password, sessions and two-factor authentication will live here once real authentication is built.",
          },
          {
            icon: BellRing,
            title: "Notifications",
            text: "Choose which workspace events notify you, and how — email, in-app, or a quiet daily digest.",
          },
          {
            icon: SlidersHorizontal,
            title: "Personal preferences",
            text: "Language, date formats, theme and dashboard defaults, tailored to how you work.",
          },
        ].map((section) => (
          <section
            key={section.title}
            aria-label={section.title}
            className="card-shadow rounded-3xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400/15 to-cyan-400/15 text-cyan-700 ring-1 ring-cyan-100">
                <section.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                Coming soon
              </span>
            </div>
            <h3 className="mt-4 font-bold tracking-tight text-slate-950">{section.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
