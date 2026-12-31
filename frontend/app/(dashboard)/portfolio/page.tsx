import Link from "next/link";

function Portfolio() {
    return (
        <section className="relative isolate mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-center overflow-hidden px-6 py-16">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute right-0 top-10 -z-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

            {/* Introduction */}
            <p className="mb-5 flex items-center gap-3 text-xl font-bold uppercase tracking-[0.25em] text-blue-600">
                <span className="h-[2px] w-5 rounded-full bg-blue-600" />
                Hello, I'm
            </p>

            {/* Name */}
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                Ajithkumar{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                    Anandan
                </span>
            </h1>

            {/* Designation */}
            <h2 className="mt-6 text-xl font-semibold tracking-wide text-gray-600 sm:text-2xl">
                Full Stack Developer
                <span className="mx-3 text-blue-500">|</span>
                <span className="text-blue-600">
                    React.js & Next.js Specialist
                </span>
            </h2>

            {/* Professional Summary */}
            <div className="mt-7 space-y-5 text-base leading-8 text-gray-500 sm:text-lg">

                <p>
                    I'm a passionate{" "}
                    <strong className="font-semibold text-gray-900">
                        Full Stack Developer
                    </strong>{" "}
                    with over 6 years of experience building scalable,
                    responsive, and high-performance web applications.
                </p>

                <p>
                    I specialize in modern frontend development using
                    <strong className="font-semibold text-gray-900"> React.js, Next.js, JavaScript,
                    TypeScript, Redux, HTML5, CSS3, and Tailwind CSS.</strong>
                    I also work with backend technologies including
                    <strong className="font-semibold text-gray-900"> Python, FastAPI, REST APIs,
                    and PostgreSQL.</strong>
                </p>

                <p>
                    Experienced in developing business applications,
                    interactive dashboards, reporting systems, reusable UI
                    components, API integrations, and responsive user interfaces.
                    I focus on writing clean, maintainable code and delivering
                    reliable solutions that support business requirements.
                </p>

                <p>
                    I'm continuously exploring modern technologies,
                    including Generative AI, LLMs, and AI-powered application
                    development, to expand my engineering capabilities.
                </p>

            </div>

        </section>
    );
}

export default Portfolio;