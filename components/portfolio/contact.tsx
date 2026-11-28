
"use client";

import { useState } from "react";

export default function Contact() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setStatus("");

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    subject: formData.get("subject"),
                    message: formData.get("message"),
                }),
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setStatus("Message sent successfully!");
            form.reset();
        } catch {
            setStatus("Unable to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold">
                Let's <span className="text-blue-600">Connect</span>
            </h2>

            <p className="mt-5 text-gray-500">
                Interested in working together? Feel free to contact me.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <textarea
                    name="message"
                    placeholder="Your Message"
                    rows={5}
                    required
                    className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Sending..." : "Send Message"}
                </button>

                {status && (
                    <p className="text-sm text-gray-600">{status}</p>
                )}
            </form>
        </section>
    );
}
