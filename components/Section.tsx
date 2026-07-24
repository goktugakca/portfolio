export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-16">
      <p className="mb-8 font-mono text-sm text-muted">
        <span className="text-accent">#</span> {title}
      </p>
      {children}
    </section>
  );
}
