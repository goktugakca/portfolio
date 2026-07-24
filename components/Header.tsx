import Link from "next/link";

const nav = [
  { href: "/#about", label: "about" },
  { href: "/#experience", label: "experience" },
  { href: "/#projects", label: "projects" },
  { href: "/#skills", label: "skills" },
  { href: "/#contact", label: "contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border/80 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4 font-mono text-sm">
        <Link href="/" className="text-accent">
          ~/goktug
        </Link>
        <div className="hidden gap-5 sm:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
