import Image from "next/image";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import {
  education,
  experience,
  hobbies,
  languages,
  profile,
  projects,
  skills,
} from "@/lib/data";

export default function Home() {
  return (
    <div className="flex-1 font-sans">
      <Header />

      <main id="top" className="mx-auto max-w-3xl px-6">
        {/* Hero */}
        <section className="flex min-h-[70vh] flex-col justify-center gap-6 py-20 sm:flex-row sm:items-center sm:gap-10">
          <div className="order-2 flex flex-col gap-6 sm:order-1">
            <p className="font-mono text-sm text-accent">
              <span className="text-muted">$</span> whoami
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {profile.name}
            </h1>
            <p className="font-mono text-lg text-muted">{profile.role}</p>
            <p className="max-w-xl text-base leading-relaxed text-muted">
              {profile.summary}
            </p>
            <p className="font-mono text-sm text-muted">
              {profile.location} · {profile.relocation}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#projects"
                className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-[#0d1117] transition-opacity hover:opacity-90"
              >
                view projects
              </a>
              <a
                href={profile.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                download cv
              </a>
              <a
                href="#contact"
                className="rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                contact
              </a>
            </div>
          </div>
          <div className="order-1 sm:order-2">
            <div className="h-32 w-32 overflow-hidden rounded-full border border-border sm:h-40 sm:w-40">
              <Image
                src={profile.photo}
                alt={profile.name}
                width={160}
                height={160}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="about">
          <p className="leading-relaxed text-muted">
            I&apos;m a Computer Engineering graduate from TOBB ETÜ, based in
            Ankara. I&apos;ve spent the last two years building production
            software across defense-industry map systems, kindergarten
            management tools, and event-driven data pipelines — mostly in
            Java/Spring Boot and React. More recently I&apos;ve been working
            on IMU-based motion estimation with PyTorch and a Unity-based 3D
            drone simulator. I like working close to large, real codebases
            and solving problems that are actually hard.
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-sm text-accent">education</h3>
              <p className="mt-2 text-sm font-medium text-foreground">
                {education.school}
              </p>
              <p className="text-sm text-muted">{education.degree}</p>
              <p className="mt-1 font-mono text-xs text-muted">
                {education.period}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-sm text-accent">languages</h3>
              <div className="mt-2 flex flex-col gap-1">
                {languages.map((lang) => (
                  <p key={lang.name} className="text-sm text-muted">
                    {lang.name}{" "}
                    <span className="font-mono text-xs">· {lang.level}</span>
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-mono text-sm text-accent">hobbies</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {hobbies.map((hobby) => (
                  <span
                    key={hobby}
                    className="rounded-full border border-border px-3 py-1 text-sm text-muted"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="experience">
          <div className="flex flex-col gap-8">
            {experience.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="border-l border-border pl-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-medium text-foreground">
                    {job.role}{" "}
                    <span className="text-muted">· {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-3 flex flex-col gap-2">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-sm leading-relaxed text-muted"
                    >
                      <span className="text-accent">▸ </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="skills">
          <div className="grid gap-6 sm:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="font-mono text-sm text-accent">{category}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-3 py-1 text-sm text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="contact">
          <p className="mb-5 leading-relaxed text-muted">
            Open to new opportunities — feel free to reach out.
          </p>
          <div className="flex flex-col gap-3 font-mono text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 text-foreground transition-colors hover:text-accent"
            >
              <span className="text-accent">email</span> {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-foreground transition-colors hover:text-accent"
            >
              <span className="text-accent">github</span> {profile.github}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-foreground transition-colors hover:text-accent"
            >
              <span className="text-accent">linkedin</span> {profile.linkedin}
            </a>
          </div>
        </Section>

        <footer className="border-t border-border py-10 text-center font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </div>
  );
}
