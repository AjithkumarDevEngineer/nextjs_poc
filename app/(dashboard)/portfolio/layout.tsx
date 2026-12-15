import React from 'react'

function layout({ children }: { children: React.ReactNode }) {
    return (
        <main className="text-gray-800 min-h-0 overflow-y-auto">
            {/* Navbar */}
            <nav className="sticky top-0 z-49 border-b border-gray-100 bg-white shadow-sm">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div className="hidden gap-8 text-sm font-medium md:flex">
                        {["Home", "About", "Skills", "Experience", "Contact"].map(
                            (item) => (
                                <a
                                    key={item}
                                    href={`/portfolio/${item.toLowerCase() === "home" ? "" : `${item.toLowerCase()}`}`}
                                    className="transition hover:text-blue-600"
                                >
                                    {item}
                                </a>
                            )
                        )}
                    </div>
                </div>
            </nav>
            {children}
        </main>
    )
}

export default layout