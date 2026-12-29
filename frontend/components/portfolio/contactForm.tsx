"use client";

import { useState, useEffect } from "react";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (status) {
            const timer = setTimeout(() => setStatus(""), 5000);
            return () => clearTimeout(timer);
        }
    }, [status]);

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setLoading(true);
        setStatus("");

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    subject: formData.get("subject"),
                    message: formData.get("message"),
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setSuccess(true);
            setStatus("Thank you for contacting me! I'll get back to you soon.");
            form.reset();

        } catch {
            setSuccess(false);
            setStatus("Unable to send your message. Please try again.");

        } finally {
            setLoading(false);
        }
    };

    const inputStyle =
        "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">

            {/* Contact Information */}
            <div className="relative overflow-hidden rounded-2xl bg-gray-900 p-8 text-white lg:col-span-2">

                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative z-10">
                    <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-blue-400">
                        CONTACT INFORMATION
                    </span>

                    <h3 className="mt-7 text-3xl font-bold">
                        Let's Talk
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                        I'm open to discussing new projects, development
                        opportunities, collaborations, and freelance work.
                        Feel free to reach out.
                    </p>

                    <div className="mt-10 space-y-8">

                        {/* Email */}
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-xl text-blue-400">
                                ✉
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm font-semibold text-gray-300">
                                    Email Address
                                </p>

                                <a
                                    href="mailto:ajithkumaranandandev@gmail.com"
                                    className="mt-2 block break-all text-sm text-gray-400 transition hover:text-blue-400"
                                >
                                    ajithkumaranandandev@gmail.com
                                </a>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-xl text-blue-400">
                                ⌖
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-gray-300">
                                    Location
                                </p>

                                <p className="mt-2 text-sm text-gray-400">
                                    Chennai, Tamil Nadu, India
                                </p>
                            </div>
                        </div>

                        {/* LinkedIn */}
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-xl text-blue-400">
                                ↗
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-gray-300">
                                    Professional Network
                                </p>

                                <a
                                    href="https://linkedin.com/in/ajithkumar-anandan-developer/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 inline-block text-sm text-gray-400 transition hover:text-blue-400"
                                >
                                    Connect on LinkedIn →
                                </a>
                            </div>
                        </div>

                    </div>

                    <div className="mt-12 border-t border-gray-700 pt-6">
                        <p className="text-sm font-medium text-gray-300">
                            Let's build something amazing together.
                        </p>

                        <p className="mt-2 text-xs text-gray-500">
                            I usually respond as soon as possible.
                        </p>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9 lg:col-span-3">

                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-gray-900">
                        Send Me a Message
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Have something to discuss? Fill out the form
                        and I'll get back to you.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
                            Your Name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            required
                            className={inputStyle}
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email address"
                            required
                            className={inputStyle}
                        />
                    </div>

                    {/* Subject */}
                    <div>
                        <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-gray-700">
                            Subject
                        </label>

                        <input
                            id="subject"
                            name="subject"
                            type="text"
                            placeholder="What would you like to discuss?"
                            required
                            className={inputStyle}
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-700">
                            Your Message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            placeholder="Write your message here..."
                            required
                            className={`${inputStyle} resize-none`}
                        />
                    </div>

                    {/* Status */}
                    {status && (
                        <div
                            role="status"
                            aria-live="polite"
                            className={`rounded-xl border px-4 py-3 text-sm ${
                                success
                                    ? "border-green-200 bg-green-50 text-green-700"
                                    : "border-red-200 bg-red-50 text-red-700"
                            }`}
                        >
                            {status}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                        {loading ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                Sending Message...
                            </>
                        ) : (
                            <>
                                Send Message
                                <span className="text-lg">→</span>
                            </>
                        )}
                    </button>

                </form>
            </div>
        </div>
    );
}