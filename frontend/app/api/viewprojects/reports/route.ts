import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      `${process.env.NEXT_APP_API_URL}/viewprojects/reports`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch reports");
    }

    const data = await response.json();

    return NextResponse.json(data);

  } catch (error) {
    console.error("Reports API Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}