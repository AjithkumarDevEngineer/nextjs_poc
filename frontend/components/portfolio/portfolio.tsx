
import React from "react";

function Portfolio() {
  const skills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Python",
    "FastAPI",
    "Tailwind CSS",
    "PostgreSQL",
    "Redux",
    "REST API",
    "Git",
  ];

  const projects = [
    {
      title: "Business Reporting Application",
      description:
        "Developed a reporting application with interactive data grids, role-based access control, and business analytics.",
      tech: ["React", "Next.js", "Kendo Grid", "REST API"],
    },
    {
      title: "Payment Portal",
      description:
        "Built a responsive payment portal with authentication, API integration, and optimized frontend performance.",
      tech: ["Next.js", "Redux", "Tailwind CSS", "JWT"],
    },
    {
      title: "AI Chat Application",
      description:
        "Developing an AI-powered application using Python, FastAPI, and modern frontend technologies.",
      tech: ["Python", "FastAPI", "React", "PostgreSQL"],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-cyan-400">
            Ajith<span className="text-white">.</span>
          </h1>

          <div className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#experience" className="hover:text-cyan-400">Experience</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-cyan-400">
          Hello, I'm
        </p>

        <h2 className="text-5xl font-extrabold md:text-7xl">
          Ajithkumar Anand
        </h2>

        <h3 className="mt-5 text-2xl font-semibold text-slate-300 md:text-3xl">
          Full Stack Developer
        </h3>

        <p className="mt-6 max-w-2xl leading-8 text-slate-400">
          I build modern, scalable, and responsive web applications
          using React, Next.js, Python, and FastAPI.
          Passionate about clean code, UI development, and AI technologies.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-slate-600 px-6 py-3 hover:border-cyan-400"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-8 text-3xl font-bold">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <p className="max-w-4xl leading-8 text-slate-400">
          I am a Full Stack Developer with experience in building
          modern web applications. My primary expertise includes
          React.js, Next.js, JavaScript, Python, FastAPI, and
          Tailwind CSS. I enjoy developing reusable components,
          integrating REST APIs, implementing authentication,
          and creating user-friendly interfaces.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-slate-900 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-3xl font-bold">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-700 bg-slate-800 px-5 py-3 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">
          Work <span className="text-cyan-400">Experience</span>
        </h2>

        <div className="space-y-8 border-l-2 border-cyan-500 pl-6">
          <div>
            <h3 className="text-xl font-semibold">
              Senior Software Engineer
            </h3>
            <p className="mt-1 text-cyan-400">
              Orion Innovation | Jan 2026 - Present
            </p>
            <p className="mt-3 text-slate-400">
              Developing React-based enterprise applications,
              financial interfaces, and interactive reporting
              solutions using Kendo Grid.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">
              Next.js & React.js Developer
            </h3>
            <p className="mt-1 text-cyan-400">
              ShootUp Technologies | Apr 2024 - Apr 2025
            </p>
            <p className="mt-3 text-slate-400">
              Developed payment portal applications, API integrations,
              authentication, and responsive interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-slate-900 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-3xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="rounded-xl border border-slate-700 bg-slate-950 p-6 transition hover:-translate-y-2 hover:border-cyan-400"
              >
                <h3 className="mb-4 text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="mb-6 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-800 px-3 py-1 text-xs text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">
          Let's <span className="text-cyan-400">Connect</span>
        </h2>

        <p className="mt-5 text-slate-400">
          Interested in working together? Feel free to contact me.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="mt-8 inline-block rounded-lg bg-cyan-500 px-8 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Send Email
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © 2026 Ajithkumar Anand. All rights reserved.
      </footer>
    </main>
  );
}

export default Portfolio;
