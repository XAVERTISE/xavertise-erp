import { Download, GitPullRequest, Scale, HeartHandshake } from "lucide-react";
import { GithubIcon } from "@/components/xavertise/github-icon";
import { XavertiseLogo } from "@/components/xavertise/xavertise-logo";
import { xavertiseConfig } from "@/config/xavertise";

export function OpenSource() {
  const { downloadUrl, supportUrl } = xavertiseConfig;

  return (
    <section id="open-source" className="scroll-mt-24 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#071426] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_24rem_at_50%_-20%,rgba(34,211,238,0.28),transparent_60%),radial-gradient(30rem_18rem_at_90%_110%,rgba(163,230,53,0.14),transparent_60%)]"
          />
          <div className="relative mx-auto max-w-3xl">
            <XavertiseLogo tone="dark" size={44} className="justify-center" />
            <h2 className="mt-8 text-4xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">
              Good Software Should Be Open.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              XAVERTISE ERP is fully open-source under the{" "}
              {xavertiseConfig.licence} licence. Read the code, follow the
              roadmap, open issues, suggest features, fork the repository and
              submit pull requests — contributions are reviewed and merged by
              the project owner.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={xavertiseConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-100"
              >
                <GithubIcon />
                View on GitHub
              </a>
              {downloadUrl ? (
                <a
                  href={downloadUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download
                </a>
              ) : (
                <span
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-slate-400"
                  aria-disabled="true"
                  title="Download will be available when the first release is published"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download — coming with first release
                </span>
              )}
            </div>

            <div className="mt-12 grid gap-4 text-left sm:grid-cols-3">
              {[
                {
                  icon: Scale,
                  title: xavertiseConfig.licence,
                  text: "Free to use, study, share and improve — with the same freedom preserved for everyone.",
                },
                {
                  icon: GitPullRequest,
                  title: "Contribute",
                  text: "Fork, branch, and open a pull request. CI checks and owner approval keep main protected.",
                },
                {
                  icon: HeartHandshake,
                  title: "Support the project",
                  text: supportUrl
                    ? "Support ongoing development and help the modules ship sooner."
                    : "A support link will be added here when it is ready — no placeholder URLs.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                >
                  <item.icon className="h-6 w-6 text-cyan-300" aria-hidden="true" />
                  <h3 className="mt-4 font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Branding */}
        <div className="py-24 text-center sm:py-28">
          <XavertiseLogo size={56} className="justify-center" />
          <p className="mt-8 text-2xl font-extrabold tracking-[0.18em] text-slate-950 sm:text-3xl">
            IDEAS. <span className="text-cyan-700">INTELLIGENCE.</span>{" "}
            <span className="brand-gradient-text">INNOVATION.</span>
          </p>
          <p className="mt-4 text-sm font-semibold tracking-[0.3em] text-slate-500">
            {xavertiseConfig.brandPhrase}
          </p>
        </div>
      </div>
    </section>
  );
}
