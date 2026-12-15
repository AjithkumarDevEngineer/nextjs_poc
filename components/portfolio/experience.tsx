
const experiences = [
    {
        company: "Orion Innovation",
        period: "January 2026 – Present",
        role: "Senior Software Engineer – React.js",
        current: true,
        description: [
            "Develop React.js applications for KPMG based on business and functional requirements.",
            "Build responsive financial application interfaces using KendoReact Grid.",
            "Implement routing, REST API integration, API interceptors, Redux state management, and role-based access control.",
            "Develop and maintain frontend components using HTML5, CSS3, SCSS, and JavaScript.",
            "Use Git for version control and collaborative development."
        ]
    },
    {
        company: "Harita Techserv Private Limited",
        period: "June 2025 – July 2025",
        role: "Frontend Developer – Next.js & React.js",
        current: false,
        description: [
            "Developed reusable React components and optimized application performance and maintainability.",
            "Collaborated with cross-functional teams to deliver business requirements and improve user experience."
        ]
    },
    {
        company: "ShootUp Technologies Pvt. Ltd.",
        period: "April 2024 – April 2025",
        role: "Next.js & React.js Developer",
        current: false,
        description: [
            "Developed a payment portal supporting secure and seamless e-commerce transactions.",
            "Implemented SSR, SSG, ISR, API Routes, and Middleware to improve performance, scalability, and security.",
            "Integrated JWT/OAuth authentication and optimized SEO, caching, and page load speed.",
            "Built responsive interfaces using Tailwind CSS, SASS, and Redux.",
            "Maintained a Design Language System (DLS) to ensure reusable, consistent, and accessible UI components."
        ]
    },
    {
        company: "JOY Infotech Consulting Pvt. Ltd.",
        period: "September 2023 – March 2024",
        role: "React.js Developer",
        current: false,
        description: [
            "Developed React.js applications for Vivriti Capital based on business and functional requirements (BRD/FRD).",
            "Built responsive financial application interfaces using Ant Design.",
            "Supported ESG-related application requirements and compliance-focused development."
        ]
    },
    {
        company: "Apsis Technologies Pvt. Ltd.",
        period: "June 2020 – August 2023",
        role: "Front-End Developer",
        current: false,
        description: [
            "Developed responsive web interfaces using HTML, CSS, JavaScript, and React.js.",
            "Implemented interactive data visualizations using Chart.js.",
            "Integrated JWT-based authentication and authorization to enhance application security.",
            "Improved UI functionality, maintainability, and performance using modern frontend development practices."
        ]
    }
];

export function ExperienceComponent() {
    return (
        <section
            id="experience"
            className="scroll-mt-24 mx-auto max-w-6xl px-6 py-16"
        >
            {/* Section Heading */}
            <div className="mb-12">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                    My Career Journey
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
                    Work <span className="text-blue-600">Experience</span>
                </h2>

                <div className="mt-4 h-1 w-16 rounded-full bg-blue-600" />

                <p className="mt-5 max-w-2xl text-base leading-7 text-gray-500">
                    My professional journey, working on enterprise applications,
                    financial platforms, payment solutions, and modern web
                    technologies.
                </p>
            </div>

            {/* Experience Timeline */}
            <div className="relative ml-2 border-l-2 border-blue-100 pl-7 sm:ml-4 sm:pl-10">

                {experiences.map((experience, index) => (
                    <article
                        key={experience.company}
                        className={`relative pb-12 last:pb-0`}
                    >
                        {/* Timeline Dot */}
                        <span className="absolute -left-[35px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-blue-600 bg-white sm:-left-[48px]">
                        </span>

                        {/* Experience Card */}
                        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md sm:p-7">

                            {/* Company and Duration */}
                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">
                                        {experience.company}
                                    </h3>

                                    <p className="mt-2 text-base font-semibold text-blue-600">
                                        {experience.role}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                                    <span className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
                                        {experience.period}
                                    </span>

                                    {experience.current && (
                                        <span className="rounded-md bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                                            Current
                                        </span>
                                    )}
                                </div>

                            </div>

                            {/* Responsibilities */}
                            <ul className="mt-6 space-y-3">
                                {experience.description.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 text-sm leading-7 text-gray-600 sm:text-base"
                                    >
                                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />

                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                        </div>
                    </article>
                ))}

            </div>
        </section>
    );
}

export default ExperienceComponent;
