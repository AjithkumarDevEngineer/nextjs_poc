
import AboutComponent from "../../components/portfolio/about";
import SkillsComponent from "../../components/portfolio/skills"
import ExperienceComponent from "../../components/portfolio/experience";
import ContactComponent from "../../components/portfolio/contact";

function Portfolio() {
  const skills = [
    "React.js", "Next.js", "TypeScript", "JavaScript",
    "Python", "FastAPI", "Tailwind CSS", "PostgreSQL",
    "Redux", "REST API", "Git",
  ];


  return (
    <main className="bg-white text-gray-800">

      {/* Navbar */}
      <nav className="sticky top-[-1.125rem] z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
          <div className="hidden gap-8 text-sm font-medium md:flex">
            {["About", "Skills", "Experience", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition hover:text-blue-600"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </nav>

      {/* Myself */}
      <section className="scroll-mt-16 mx-auto flex min-h-[50vh] max-w-6xl flex-col justify-center px-6">
        <p className="mb-4 font-semibold text-blue-600">
          HELLO, I'M
        </p>

        <h2 className="text-2xl font-extrabold tracking-tight md:text-2xl">
          Ajithkumar Anandan
        </h2>

        <h3 className="mt-5 text-xl font-semibold text-gray-500 md:text-xl">
          Full Stack Developer
        </h3>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500">
          I build modern, scalable, and responsive web applications
          using React, Next.js, Python, and FastAPI. Passionate about
          clean architecture, UI development, and AI technologies.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-gray-300 px-7 py-3 font-semibold transition hover:border-blue-600 hover:text-blue-600"
          >
            Contact Me
          </a>
        </div>
      </section>
      { /* About*/}
      <section id="about" className="bg-gray-50 px-6 py-10 scroll-mt-16">
        <AboutComponent />
      </section>
      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-10 scroll-mt-16">
        <SkillsComponent skills={skills} />
      </section>
      {/* Experience */}
      <section id="experience" className="bg-gray-50 px-6 py-10 scroll-mt-16">
        <ExperienceComponent />
      </section>
      {/* Contact */}
      <section id="contact" className="bg-gray-50 px-6 py-10 text-center scroll-mt-16">
        <ContactComponent />
      </section>
    </main>
  );
}

export default Portfolio;
