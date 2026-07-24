export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      className="flex aspect-video w-full items-center justify-center rounded-lg border border-dashed border-border bg-surface bg-[repeating-linear-gradient(135deg,transparent,transparent_10px,var(--border)_10px,var(--border)_11px)]"
      aria-hidden
    >
      <span className="rounded border border-border bg-background px-3 py-1 font-mono text-xs text-muted">
        {label}
      </span>
    </div>
  );
}
