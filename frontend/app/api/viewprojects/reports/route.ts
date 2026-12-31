import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_APP_API_URL;

export async function GET() {
  try {
    const response = await fetch(`${API_URL}/viewprojects/reports`, {
      method: "GET",
      cache: "no-store",
    });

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

export async function PUT(request: NextRequest) {
  try {
    // 1. Get request body from frontend
    const body = await request.json();

    // 2. Forward payload to FastAPI
    const response = await fetch(`${API_URL}/viewprojects/reports/metric-values-update`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    // 3. Handle backend errors
    if (!response.ok) {
      const errorData = await response.json();

      return NextResponse.json(errorData, {
        status: response.status,
      });
    }

    // 4. Return backend response
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Reports API Error:", error);

    return NextResponse.json(
      { message: "Failed to update reports" },
      { status: 500 }
    );
  }
}