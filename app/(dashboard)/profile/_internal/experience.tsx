
export function ExperienceComponent() {
    return (
        <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-bold">
                Work <span className="text-blue-600">Experience</span>
            </h2>

            <div className="space-y-10 border-l-2 border-blue-500 pl-6">
                <div>
                    <h3 className="text-xl font-bold">
                        Senior Software Engineer
                    </h3>
                    <p className="mt-2 font-medium text-blue-600">
                        Orion Innovation | Jan 2026 - Present
                    </p>
                    <p className="mt-3 leading-7 text-gray-600">
                        Developing enterprise React applications, financial
                        interfaces, and interactive reporting solutions using
                        Kendo Grid.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-bold">
                        Next.js & React.js Developer
                    </h3>
                    <p className="mt-2 font-medium text-blue-600">
                        ShootUp Technologies | Apr 2024 - Apr 2025
                    </p>
                    <p className="mt-3 leading-7 text-gray-600">
                        Developed payment portal applications, API integrations,
                        authentication, and responsive interfaces.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default ExperienceComponent