function ContactComponent() {
    return (
        <>
            <h2 className="text-3xl font-bold">
                Let's <span className="text-blue-600">Connect</span>
            </h2>

            <p className="mt-5 text-gray-500">
                Interested in working together? Feel free to contact me.
            </p>

            <a
                href="mailto:ajithkumaranandandev@gmail.com"
                className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
                Send Email
            </a>
        </>
    )
}

export default ContactComponent