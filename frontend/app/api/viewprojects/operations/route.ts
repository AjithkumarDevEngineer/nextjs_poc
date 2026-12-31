import { NextResponse } from "next/server";

interface MetricItem {
  id: string;
  title: string;
  metric_id: number;
  values: (string | number)[];
}

interface CategoryItem {
  id: string;
  title: string;
  category_id: number;
  report_id: number;
  childrens: MetricItem[];
}

export async function GET(): Promise<NextResponse> {
  try {
    const baseUrl = process.env.NEXT_APP_API_URL;
    if (!baseUrl) {
      throw new Error("NEXT_APP_API_URL is not configured");
    }

    const response = await fetch(`${baseUrl}/viewprojects/reports`, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Upstream API error: ${response.status}`);
    }

    const json = await response.json();
    // Unwrap `.data` if the backend wraps the year keys inside `{ data: { "2025": ... } }`
    const reportData: Record<string, CategoryItem[]> = json?.data ?? json ?? {};

    const yearKeys = Object.keys(reportData).sort().reverse();
    const rowMap = new Map<number, Record<string, string | number>>();

    yearKeys.forEach((year) => {
      const categories = Array.isArray(reportData[year]) ? reportData[year] : [];
      const operationalCategory = categories.find(
        (cat) => cat.id === "operational"
      );

      operationalCategory?.childrens?.forEach((metric) => {
        if (!rowMap.has(metric.metric_id)) {
          rowMap.set(metric.metric_id, {
            metric_id: metric.metric_id,
            metric: metric.title,
          });
        }

        const row = rowMap.get(metric.metric_id)!;
        metric.values?.forEach((val, idx) => {
          row[`${year}_q${idx + 1}`] = val;
        });
      });
    });

    return NextResponse.json({
      years: yearKeys,
      rows: Array.from(rowMap.values()),
    });
  } catch (error) {
    console.error("Reports API Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}
