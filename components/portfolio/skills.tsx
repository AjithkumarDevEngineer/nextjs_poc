
const skillCategories = [
    {
        title: "Frontend Frameworks",
        description: "Modern frontend application development",
        skills: ["React.js", "Next.js", "FastAPI"]
    },
    {
        title: "Programming Languages",
        description: "Core programming and web technologies",
        skills: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3", "JSX"]
    },
    {
        title: "React Development",
        description: "Component-based development and React features",
        skills: ["React Hooks", "Functional Components", "Reusable Components", "React Lifecycle"]
    },
    {
        title: "State Management",
        description: "Application state and data flow management",
        skills: ["Redux", "Redux Toolkit", "Context API"]
    },
    {
        title: "UI Libraries & Tools",
        description: "UI frameworks, component libraries and visualization",
        skills: [
            "KendoReact Grid",
            "Ant Design",
            "Material UI",
            "Bootstrap",
            "Tailwind CSS",
            "Chart.js",
            "jQuery",
            "Radix UI",
            "Design Language System (DLS)"
        ]
    },
    {
        title: "Web Development",
        description: "Responsive and scalable web application development",
        skills: [
            "UI Design",
            "Frontend Architecture",
            "Responsive Design",
            "Cross-Browser Compatibility",
            "Single Page Applications (SPAs)",
            "SSR",
            "SSG",
            "ISR"
        ]
    },
    {
        title: "API Integration & Security",
        description: "Backend communication and application security",
        skills: [
            "RESTful APIs",
            "CRUD Operations",
            "API Interceptors",
            "Axios",
            "Fetch API",
            "JWT Authentication",
            "OAuth",
            "Role-Based Access Control (RBAC)"
        ]
    },
    {
        title: "Development Tools",
        description: "Version control, debugging and package management",
        skills: ["Git", "GitHub", "npm", "Debugging", "Jira"]
    },
    {
        title: "Software Development Practices",
        description: "Collaborative software development methodologies",
        skills: ["Agile", "Scrum", "SDLC", "Sprint Planning", "Requirement Analysis"]
    }
];

function SkillsComponent() {
    return (
        <section
            id="skills"
            className="scroll-mt-24 mx-auto max-w-6xl px-6 py-16"
        >
            {/* Section Heading */}
            <div className="mb-12">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                    What I Work With
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
                    Technical <span className="text-blue-600">Skills</span>
                </h2>

                <div className="mt-4 h-1 w-16 rounded-full bg-blue-600" />

                <p className="mt-5 max-w-2xl text-base leading-7 text-gray-500">
                    Technologies, frameworks, libraries, and tools I use
                    to build modern, scalable, and high-performance
                    web applications.
                </p>
            </div>

            {/* Skills Categories */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {skillCategories.map((category) => (
                    <div
                        key={category.title}
                        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                    >
                        <h3 className="text-lg font-bold text-gray-900">
                            {category.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            {category.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {category.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
}

export default SkillsComponent;
