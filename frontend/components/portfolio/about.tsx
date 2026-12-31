
function AboutComponent() {
    return (
        <section
            id="about"
            className="scroll-mt-24 mx-auto max-w-6xl px-6 py-16 pt-6"
        >
            {/* Section Heading */}
            <div className="mb-10">
                <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                    Get to know me
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
                    About <span className="text-blue-600">Me</span>
                </h2>

                <div className="mt-4 h-1 w-16 rounded-full bg-blue-600" />
            </div>

            {/* Introduction */}
            <div className="mb-10 max-w-4xl">
                <p className="text-base leading-8 text-gray-600">
                    I am a Full Stack Developer with over 6 years of professional
                    experience in frontend development, specializing in building
                    scalable, responsive, and high-performance web applications
                    using React.js and modern JavaScript technologies.
                </p>

                <p className="mt-4 text-base leading-8 text-gray-600">
                    Experienced in the complete Software Development Life Cycle
                    (SDLC), including requirement analysis, UI development,
                    API integration, testing, debugging, and deployment.
                    Passionate about creating reusable components, optimizing
                    application performance, and delivering user-friendly
                    solutions.
                </p>
            </div>

            {/* Experience Highlights */}
            <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h3 className="text-2xl font-bold text-blue-600">
                        6+ Years
                    </h3>
                    <p className="mt-2 text-sm font-medium text-gray-600">
                        Professional Experience
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h3 className="text-2xl font-bold text-blue-600">
                        Full Stack
                    </h3>
                    <p className="mt-2 text-sm font-medium text-gray-600">
                        Development Expertise
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h3 className="text-2xl font-bold text-blue-600">
                        SDLC
                    </h3>
                    <p className="mt-2 text-sm font-medium text-gray-600">
                        End-to-End Development
                    </p>
                </div>
            </div>

            {/* Technical Expertise */}
            <div>
                <h3 className="mb-5 text-xl font-bold text-gray-900">
                    Technical Expertise
                </h3>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    <div className="rounded-xl border border-gray-200 p-6">
                        <h4 className="mb-4 font-semibold text-gray-900">
                            Frontend Development
                        </h4>

                        <ul className="space-y-3 text-sm leading-6 text-gray-600">
                            <li>JavaScript (ES6+), TypeScript</li>
                            <li>React.js, Next.js</li>
                            <li>Redux, Redux Toolkit, React Hooks</li>
                            <li>HTML5, CSS3, SCSS</li>
                            <li>Tailwind CSS, Bootstrap</li>
                            <li>KendoReact Grid, Material UI, Ant Design</li>
                            <li>Responsive UI and Component Architecture</li>
                        </ul>
                    </div>

                    <div className="rounded-xl border border-gray-200 p-6">
                        <h4 className="mb-4 font-semibold text-gray-900">
                            Backend & Database
                        </h4>

                        <ul className="space-y-3 text-sm leading-6 text-gray-600">
                            <li>Python, FastAPI, Node.js</li>
                            <li>RESTful API Development and Integration</li>
                            <li>CRUD Operations and API Interceptors</li>
                            <li>PostgreSQL, MySQL</li>
                            <li>JWT, OAuth, Role-Based Access Control</li>
                            <li>Axios, Fetch API, Async/Await</li>
                        </ul>
                    </div>

                    <div className="rounded-xl border border-gray-200 p-6">
                        <h4 className="mb-4 font-semibold text-gray-900">
                            Performance & Architecture
                        </h4>

                        <ul className="space-y-3 text-sm leading-6 text-gray-600">
                            <li>React Performance Optimization</li>
                            <li>React.memo, useMemo, useCallback</li>
                            <li>Lazy Loading and Code Splitting</li>
                            <li>Reusable Component Architecture</li>
                            <li>Design Language Systems (DLS)</li>
                            <li>Cross-Browser Compatibility</li>
                        </ul>
                    </div>

                    <div className="rounded-xl border border-gray-200 p-6">
                        <h4 className="mb-4 font-semibold text-gray-900">
                            Tools & Methodologies
                        </h4>

                        <ul className="space-y-3 text-sm leading-6 text-gray-600">
                            <li>Git, GitHub, npm</li>
                            <li>Agile / Scrum Methodologies and Jira</li>
                            <li>Requirement Analysis and SDLC</li>
                            <li>Debugging and Testing</li>
                            <li>Cross-Functional Team Collaboration</li>
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default AboutComponent;
