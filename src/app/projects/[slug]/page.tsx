import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.name} — Sherbaj Ahmed`,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const otherProjects = projects.filter((p) => p.slug !== project.slug);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-borderc bg-dark/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-5 sm:px-6 py-4">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-sm font-medium text-body transition hover:text-primary"
          >
            <i className="fa-solid fa-arrow-left" /> Back to projects
          </Link>
        </div>
      </header>

      <main className="bg-circuitry relative min-h-screen pt-28 pb-24">
        <article className="relative z-[2] mx-auto max-w-3xl px-5 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {project.tagline}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white text-glow">{project.name}</h1>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-borderc bg-card/70 px-3 py-1 text-[0.75rem] text-muted"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-borderc px-5 py-2.5 text-sm font-medium text-body transition hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(0,217,245,0.3)]"
            >
              <i className="fa-brands fa-github" /> Source Code
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="animate-glowPulse inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-dark transition hover:bg-primary-soft"
              >
                <i className="fa-solid fa-arrow-up-right-from-square" /> Live Link
              </a>
            )}
          </div>

          <div className="mt-10 space-y-4 border-t border-borderc pt-8 text-[0.9375rem] leading-relaxed text-body/90">
            {project.detail.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-borderc bg-card/60 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
              Key features
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[0.875rem] leading-relaxed text-body/90">
                  <i className="fa-solid fa-circle-check mt-1 text-xs text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 border-t border-borderc pt-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              More projects
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {otherProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="rounded-xl border border-borderc bg-card/60 p-4 transition hover:-translate-y-1 hover:border-primary/50 hover:bg-card hover:shadow-[0_0_24px_rgba(0,217,245,0.25)]"
                >
                  <p className="text-lg font-bold text-white">{p.name}</p>
                  <p className="mt-1 text-xs text-muted">{p.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
