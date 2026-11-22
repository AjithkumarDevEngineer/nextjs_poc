

function SkillsComponent({ skills }: { skills: string[] }) {
    return (
        <>
            <h2 className="mb-10 text-3xl font-bold">
                Technical <span className="text-blue-600">Skills</span>
            </h2>

            <div className="flex flex-wrap gap-4">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-lg border border-gray-200 bg-white px-5 py-3 font-medium text-gray-700 shadow-sm transition hover:border-blue-500 hover:text-blue-600"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </>
    )
}

export default SkillsComponent