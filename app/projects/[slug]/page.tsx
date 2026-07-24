import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="flex-1 font-sans">
      <Header />

      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/#projects"
          className="font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          ← back to projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {project.name}
          </h1>
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            view on github ↗
          </a>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-6 leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-8 flex flex-col gap-6">
          {project.images.length > 0 ? (
            project.images.map((image) => (
              <figure key={image.src}>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-background">
                  <Image
                    src={image.src}
                    alt={image.caption}
                    fill
                    sizes="(min-width: 640px) 672px, 100vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-xs text-muted">
                  {image.caption}
                </figcaption>
              </figure>
            ))
          ) : (
            <ImagePlaceholder label="screenshots coming soon" />
          )}
        </div>

        <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-mono text-sm text-accent"># role</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.role}
          </p>
        </section>

        <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-mono text-sm text-accent"># architecture</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {project.architecture.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted">
                <span className="text-accent">▸ </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-border pb-16 pt-8">
          <h2 className="font-mono text-sm text-accent"># challenges</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {project.challenges.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted">
                <span className="text-accent">▸ </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
