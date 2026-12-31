"use client";
import { Grid, GridColumn as Column } from "@progress/kendo-react-grid";
import "@progress/kendo-theme-default/dist/all.css";

import { useEffect, useState } from "react";

const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

interface ReportState {
  years: string[];
  rows: Record<string, string | number>[];
}

export default function OperationalOnlyGrid() {
  const [report, setReport] = useState<ReportState>({ years: [], rows: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/viewprojects/operations");
        if (!response.ok) throw new Error("Failed to fetch");

        const res: ReportState = await response.json();
        setReport({
          years: res?.years ?? [],
          rows: res?.rows ?? [],
        });
      } catch (error) {
        console.error("Error fetching operational data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading operational data...</div>;

  return (
    <Grid data={report.rows} autoProcessData={true} filterable={false} 
              className="bordered-grid">
      <Column field="metric" title="Operational Metric" width="180px" locked={true} />

      {report.years.map((year) => (
        <Column key={year} title={year}>
          {QUARTERS.map((q, idx) => (
            <Column
              key={`${year}_q${idx + 1}`}
              field={`${year}_q${idx + 1}`}
              title={q}
              format="{0:n0}"
              width="100px"
            />
          ))}
        </Column>
      ))}
    </Grid>
  );
}
