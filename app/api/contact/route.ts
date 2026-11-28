
import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
    try {
        const { name, email, subject, message } =
            await request.json();

        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        await resend.emails.send({
            from: "Portfolio <onboarding@resend.dev>",
            to: ["ajithkumaranandandev@gmail.com"],
            replyTo: email,
            subject: `Portfolio Feedback: ${subject}`,
            text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
            `,
        });

        return NextResponse.json({
            success: true,
            message: "Email sent successfully",
        });

    } catch (error) {
        console.error("Email error:", error);

        return NextResponse.json(
            { error: "Failed to send email" },
            { status: 500 }
        );
    }
}
