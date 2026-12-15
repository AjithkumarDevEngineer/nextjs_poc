import ContactForm from "./contactForm";

export default function Contact() {
    return (
        <section
            id="contact"
            className="scroll-mt-24 mx-auto max-w-7xl px-6 py-20"
        >
            {/* Section Heading */}
            <div className="mb-12 text-center">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
                    Get In Touch
                </p>

                <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                    Let's <span className="text-blue-600">Connect</span>
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-500">
                    Have a project in mind, need a developer, or want to
                    discuss an opportunity? I'd love to hear from you.
                    Let's build something amazing together.
                </p>

                <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-blue-600" />
            </div>

            {/* Contact Components */}
            <ContactForm />
        </section>
    );
}