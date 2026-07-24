import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.images[0];
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-3 rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent"
    >
      {cover ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-background">
          <Image
            src={cover.src}
            alt={project.name}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <ImagePlaceholder label="screenshot coming soon" />
      )}
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-foreground group-hover:text-accent">
          {project.name}
        </h3>
        <span className="font-mono text-xs text-muted">→</span>
      </div>
      <p className="text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
