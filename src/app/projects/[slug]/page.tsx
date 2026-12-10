import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, CircleDot } from "lucide-react";
import StackIcon from "tech-stack-icons";

import Badge from "@/components/Badge";
import GalaxyBackground from "@/components/GalaxyBackground";
import { GithubIcon } from "@/components/SocialIcons";
import { INVERT_ICONS } from "@/data/icons";
import { projectDetails } from "@/data/projectDetails";
import {
  personalInfo,
  projectSlug,
  projects,
  type Project,
  type TechBadge,
} from "@/data/siteData";

export const revalidate = 3600;

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

function hexToRgba(hex: string, alpha: number): string {
  let h = hex.replace("#", "");
  if (h.length === 3) {
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return `rgba(59, 130, 246, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function iconClass(icon: string, base: string): string {
  return INVERT_ICONS.has(icon) ? `${base} brightness-0 invert` : base;
}

function TechChip({ tech }: { tech: TechBadge }) {
  if (tech.icon) {
    return (
      <span className="inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-lg bg-white/[0.04] border border-border-subtle text-[12px] font-medium text-text-secondary">
        <StackIcon name={tech.icon} className={iconClass(tech.icon, "w-4 h-4")} />
        {tech.name}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white/[0.04] border border-border-subtle text-[12px] font-medium text-text-secondary">
      {tech.name}
    </span>
  );
}

function repoFromGitHubUrl(
  url: string,
): { owner: string; repo: string } | null {
  const match = url
    .replace(/\.git$/, "")
    .replace(/\/+$/, "")
    .match(/github\.com\/([^/]+)\/([^/]+)/);
  return match ? { owner: match[1], repo: match[2] } : null;
}

// ─────────────────────────────────────────────────────────────
// Live repository metadata (public repos only; silently omitted otherwise)
// ─────────────────────────────────────────────────────────────

interface RepoMeta {
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  language: string | null;
  license: string | null;
  topics: string[];
  pushedAt: string | null;
}

async function fetchRepoMeta(githubUrl: string): Promise<RepoMeta | null> {
  const repo = repoFromGitHubUrl(githubUrl);
  if (!repo) return null;
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-site",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(
      `https://api.github.com/repos/${repo.owner}/${repo.repo}`,
      { headers, next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const json = await res.json();
    return {
      fullName: json.full_name ?? `${repo.owner}/${repo.repo}`,
      description: json.description ?? null,
      htmlUrl: json.html_url ?? githubUrl,
      homepage: json.homepage ?? null,
      stars: json.stargazers_count ?? 0,
      forks: json.forks_count ?? 0,
      openIssues: json.open_issues_count ?? 0,
      language: json.language ?? null,
      license: json.license?.spdx_id ?? json.license?.name ?? null,
      topics: Array.isArray(json.topics) ? json.topics : [],
      pushedAt: json.pushed_at ?? null,
    };
  } catch {
    return null;
  }
}

// ─────────────────────────────────────────────────────────────
// Route
// ─────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return projects.map((project) => ({ slug: projectSlug(project.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => projectSlug(p.title) === slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${personalInfo.name}`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project: Project | undefined = projects.find(
    (p) => projectSlug(p.title) === slug,
  );
  if (!project) notFound();

  const repoMeta = await fetchRepoMeta(project.github);
  const sections = projectDetails[slug] ?? [];
  const accent = project.accent;

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <GalaxyBackground />
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-text-muted hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to projects
        </Link>

        {/* Hero */}
        <div className="relative rounded-[28px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-5 sm:p-8 overflow-hidden">
          <div
            className="pointer-events-none absolute -inset-px rounded-[28px]"
            style={{
              background: `radial-gradient(60% 60% at 50% 0%, ${hexToRgba(accent, 0.12)} 0%, transparent 70%)`,
            }}
          />

          <div className="relative z-10">
            <Badge icon={<CircleDot size={14} />}>Project detail</Badge>

            <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-white">
              {project.title}
            </h1>
            <p
              className="mt-2 text-[15px] font-medium"
              style={{ color: accent }}
            >
              {project.tagline}
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white text-black text-[13px] font-semibold hover:bg-white/90 transition-colors"
                >
                  Live demo
                  <ArrowUpRight size={15} />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/[0.06] border border-border-subtle text-white text-[13px] font-medium hover:bg-white/[0.12] hover:border-border-hover transition-colors"
              >
                <GithubIcon size={15} />
                Code
              </a>
            </div>

            {/* Tech */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <TechChip key={t.name} tech={t} />
              ))}
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-8 relative rounded-[24px] border border-border-subtle bg-surface-card/70 p-4 sm:p-5 overflow-hidden">
          <div className="relative w-full overflow-hidden rounded-xl border border-border-subtle bg-surface aspect-[16/10]">
            {project.image ? (
              <Image
                src={project.image}
                alt={`Screenshot of the ${project.title} live site`}
                fill
                sizes="(max-width: 1024px) 90vw, 900px"
                className="object-cover object-top"
              />
            ) : (
              <div
                className="relative flex items-center justify-center h-full"
                style={{
                  background: `radial-gradient(120% 120% at 50% 0%, ${hexToRgba(accent, 0.18)} 0%, transparent 62%)`,
                }}
              >
                <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:24px_24px]" />
                <span className="absolute font-serif leading-none text-white/[0.05] select-none text-[clamp(5rem,14vw,9rem)]">
                  {project.title.charAt(0)}
                </span>
                {project.tech.find((t) => t.icon)?.icon && (
                  <div
                    className="relative z-10 rounded-2xl border border-border-subtle bg-black/40 backdrop-blur-sm p-5"
                    style={{ boxShadow: `0 10px 50px ${hexToRgba(accent, 0.3)}` }}
                  >
                    <StackIcon
                      name={project.tech.find((t) => t.icon)!.icon!}
                      className={iconClass(
                        project.tech.find((t) => t.icon)!.icon!,
                        "w-12 h-12",
                      )}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
          <p className="mt-3 text-center text-[12px] text-text-muted truncate">
            {project.domain}
          </p>
        </div>

        {/* About */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              About <span className="font-serif italic font-normal text-text-secondary">this project</span>
            </h2>
            <p className="mt-4 text-[15px] text-text-muted leading-relaxed">
              {project.description}
            </p>

            <div className="mt-10 space-y-8">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="text-[17px] font-semibold text-white tracking-tight">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full mr-2 mb-[3px]"
                      style={{ background: accent }}
                      aria-hidden="true"
                    />
                    {section.heading}
                  </h3>
                  {section.body && (
                    <p className="mt-3 text-[14px] text-text-muted leading-relaxed whitespace-pre-line">
                      {section.body}
                    </p>
                  )}
                  {section.points && (
                    <ul className="mt-3 space-y-2">
                      {section.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14px] text-text-secondary leading-relaxed"
                        >
                          <Check
                            size={15}
                            className="mt-1 shrink-0"
                            style={{ color: accent }}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-2 space-y-5">
            {/* Highlights */}
            <div className="rounded-[24px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-text-muted">
                Highlights
              </h3>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13px] text-text-secondary leading-relaxed"
                  >
                    <Check
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: accent }}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* On GitHub */}
            <div className="rounded-[24px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-text-muted flex items-center gap-2">
                <GithubIcon size={14} />
                On GitHub
              </h3>
              {repoMeta ? (
                <div className="mt-4 space-y-3">
                  <a
                    href={repoMeta.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] font-semibold text-white hover:underline truncate block"
                  >
                    {repoMeta.fullName} ↗
                  </a>
                  {repoMeta.description && (
                    <p className="text-[12px] text-text-muted leading-relaxed">
                      {repoMeta.description}
                    </p>
                  )}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {[
                      { label: "Stars", value: repoMeta.stars },
                      { label: "Forks", value: repoMeta.forks },
                      { label: "Issues", value: repoMeta.openIssues },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg bg-white/[0.04] border border-border-subtle px-2 py-2 text-center"
                      >
                        <div className="text-[15px] font-bold text-white tabular-nums">
                          {stat.value.toLocaleString("en-US")}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-text-muted">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <dl className="text-[12px] space-y-1.5 pt-1">
                    {repoMeta.language && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-text-muted">Language</dt>
                        <dd className="text-text-secondary">{repoMeta.language}</dd>
                      </div>
                    )}
                    {repoMeta.license && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-text-muted">License</dt>
                        <dd className="text-text-secondary">{repoMeta.license}</dd>
                      </div>
                    )}
                    {repoMeta.pushedAt && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-text-muted">Last push</dt>
                        <dd className="text-text-secondary">
                          {new Date(repoMeta.pushedAt).toLocaleDateString(
                            "en-US",
                            { year: "numeric", month: "short", day: "numeric" },
                          )}
                        </dd>
                      </div>
                    )}
                    {repoMeta.homepage && (
                      <div className="flex justify-between gap-3">
                        <dt className="text-text-muted">Homepage</dt>
                        <dd className="text-text-secondary truncate max-w-[160px]">
                          <a
                            href={repoMeta.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-white transition-colors"
                          >
                            {repoMeta.homepage.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>
                  {repoMeta.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {repoMeta.topics.slice(0, 8).map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-border-subtle text-[11px] text-text-muted"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-[12px] text-text-muted leading-relaxed">
                  Source repository linked in the Code button. Live metadata
                  isn&apos;t available here (private or unreachable) — the
                  project notes above are written from the repository itself.
                </p>
              )}
            </div>

            {/* Links */}
            <div className="rounded-[24px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-5">
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-text-muted">
                Links
              </h3>
              <div className="mt-4 space-y-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/[0.04] border border-border-subtle text-[13px] text-text-secondary hover:text-white hover:border-border-hover transition-colors"
                  >
                    Live preview <ArrowUpRight size={14} />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/[0.04] border border-border-subtle text-[13px] text-text-secondary hover:text-white hover:border-border-hover transition-colors"
                >
                  GitHub repository <ArrowUpRight size={14} />
                </a>
                <Link
                  href="/#projects"
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/[0.04] border border-border-subtle text-[13px] text-text-secondary hover:text-white hover:border-border-hover transition-colors"
                >
                  All projects <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Screens */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Screens{" "}
              <span className="font-serif italic font-normal text-text-secondary">
                from the app
              </span>
            </h2>
            <p className="mt-2 text-[14px] text-text-muted leading-relaxed max-w-2xl">
              Captured on a real device running the Android client — online
              checkout, offline packet hopping, and the settlement ledger behind
              it.
            </p>

            <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {project.gallery.map((shot) => (
                <figure
                  key={shot.src}
                  className="rounded-[24px] border border-border-subtle bg-surface-card/70 backdrop-blur-md p-3"
                >
                  <div className="relative aspect-[9/19] w-full overflow-hidden rounded-xl border border-border-subtle bg-black/40">
                    <Image
                      src={shot.src}
                      alt={`${project.title} — ${shot.title}`}
                      fill
                      sizes="(max-width: 1024px) 45vw, 280px"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-3 px-1">
                    <div className="text-[13px] font-semibold text-white">
                      {shot.title}
                    </div>
                    <p className="mt-1 text-[12px] text-text-muted leading-relaxed">
                      {shot.body}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[14px] text-text-muted">
            Want something like this built?
          </p>
          <Link
            href="/#contact"
            className="px-5 py-2.5 rounded-full bg-white text-black text-[13px] font-semibold hover:bg-white/90 transition-colors inline-flex items-center gap-1.5"
          >
            Contact
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
