
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    // Validate fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "All fields required" },
        { status: 400 }
      );
    }

    // Common email configuration
    const commonData = {
      service_id: process.env.EMAILJS_SERVICE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
    };

    // Admin email
    const adminEmail = fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...commonData,
          template_id: process.env.EMAILJS_TEMPLATE_ID,
          template_params: {
            name,
            email,
            subject,
            message,
          },
        }),
      }
    );

    // Customer thank-you email
    const customerEmail = fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...commonData,
          template_id: process.env.EMAILJS_TEMPLATE_CLIENT_ID,
          template_params: {
            name,
            email,
            subject,
            message,
          },
        }),
      }
    );

    // Wait for both requests
    const [adminResponse, customerResponse] =
      await Promise.all([adminEmail, customerEmail]);

    if (!adminResponse.ok || !customerResponse.ok) {
      const errors = await Promise.all([
        adminResponse.text(),
        customerResponse.text(),
      ]);

      console.error("EmailJS errors:", errors);

      return NextResponse.json(
        { success: false, message: "Email sending failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Emails sent successfully",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
