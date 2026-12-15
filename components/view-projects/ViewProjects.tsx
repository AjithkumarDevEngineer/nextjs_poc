function ViewProjects() {
    const projects = [
        {
            id: 1,
            title: "AK Business Reports",
            description: "A business reporting and analytics dashboard.",
            tech: ["Next.js", "React.js", "Tailwind CSS", "Silevis ReactGrid", "Kendo Grid", "Node.js", "Python", "FastAPI", "PostgreSQL", "MySQL", "EmailJS"],
            link: "reports",
        },
        // {
        //   id: 2,
        //   title: "Job Portal",
        //   description: "Job management and recruitment application.",
        //   tech: [".NET", "C#", "SQL Server"],
        //   link: "#",
        // },
    ];

    return (
        <section className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50">
            <div className="max-w-10xl mx-auto">

                {/* Section Header */}
                <div className="mb-12">
                    <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                        My Portfolio
                    </span>

                    <h2 className="text-2xl font-semibold uppercase tracking-widest text-gray-900 mt-3">
                        Featured Projects
                    </h2>

                    <p className="text-gray-500 mt-3 max-w-2xl">
                        Explore some of my projects, showcasing my skills in
                        frontend development, backend technologies, and database
                        management.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group relative bg-white border border-gray-200 rounded-2xl p-7
                    shadow-sm hover:shadow-xl hover:-translate-y-2
                    transition-all duration-300"
                        >
                            {/* Project Number */}
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-sm font-bold text-blue-600 bg-blue-50
                        px-4 py-2 rounded-lg">
                                    PROJECT 0{project.id}
                                </span>

                                <span className="text-gray-300 group-hover:text-blue-600
                        transition-colors text-2xl">
                                    ↗
                                </span>
                            </div>

                            {/* Project Title */}
                            <h3 className="text-xl md:text-2xl font-bold text-gray-900
                    group-hover:text-blue-600 transition-colors">
                                {project.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-500 text-sm leading-7 mt-4 mb-6">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.tech.map((item) => (
                                    <span
                                        key={item}
                                        className="text-xs font-medium text-gray-600
                                bg-gray-100 border border-gray-200
                                px-3 py-2 rounded-lg
                                hover:bg-blue-50 hover:text-blue-600
                                hover:border-blue-200 transition-colors"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>

                            {/* Project Link */}
                            <div className="pt-5 border-t border-gray-100">
                                <a
                                    href={`view-projects/${project.link}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2
                            text-sm font-semibold text-blue-600
                            hover:text-blue-800 transition-colors"
                                >
                                    View Project
                                    <span className="group-hover:translate-x-1
                            transition-transform">
                                        →
                                    </span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ViewProjects;