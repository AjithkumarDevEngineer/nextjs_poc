function Page() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center px-6">
            <div className="max-w-lg w-full text-center">

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                    <span className="text-4xl">🛠️</span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                    Settings Page Under Maintenance
                </h1>

                <p className="text-gray-500 leading-7 mb-8">
                    We're currently working on improving your settings experience.
                    This page will be available soon. Thank you for your patience!
                </p>

                <a
                    href="/portfolio"
                    className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Back to Home
                </a>

                

            </div>
        </div>
    );
}

export default Page;