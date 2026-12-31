import Sidebar from '@/components/sidebar/Sidebar'
import React from 'react'

function layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid min-h-0 grid-cols-[240px_minmax(0,1fr)]">

            {/* Sidebar - Separate Scroll */}
            <aside className="min-h-0 overflow-y-auto border-r border-gray-200 bg-white">
                <Sidebar />
            </aside>

            {/* Main Content - Separate Scroll */}
            <main className="min-h-0 overflow-y-auto bg-gray-50 p-4">
                {children}
            </main>

        </div>
    )
}

export default layout