"use client";
import {
  Grid,
  GridColumn as Column,
} from "@progress/kendo-react-grid";
import "@progress/kendo-theme-default/dist/all.css";
import { filterIcon } from "@progress/kendo-svg-icons";

import { useEffect, useMemo, useState } from "react";
import { process, type State } from "@progress/kendo-data-query";
import { ColumnMenu } from "@/components/utils/columnMenu";




const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

interface ReportState {
  years: string[];
  rows: Record<string, string | number>[];
}

export default function FinancialOnlyGrid() {
  const [report, setReport] = useState<ReportState>({ years: [], rows: [] });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<State["filter"]>({
    logic: "and",
    filters: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/viewprojects/finance");
        if (!response.ok) throw new Error("Failed to fetch");

        const res: ReportState = await response.json();
        setReport({
          years: res?.years ?? [],
          rows: res?.rows ?? [],
        });
      } catch (error) {
        console.error("Error fetching financial data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const gridData = useMemo(() => {
    return process(report.rows, {
      filter: filter,
    });
  }, [report.rows, filter]);

  if (loading) return <div>Loading financial data...</div>;

  return (
    <Grid
       style={{
    height: "auto",
    border: "1px solid #ddd",
  }}
      data={gridData}
      filter={filter}
      autoProcessData={true}
      onFilterChange={(event) => {
        setFilter(event.filter);
      }}
      columnMenuIcon={filterIcon}
      sortable={true}
      pageable={true}
      defaultTake={8}
      defaultSkip={0}
      pageSize={8}
    >
      <Column
        field="metric"
        title="Financial Metric"
        width="180px"
        locked={true}
        filter="text"
        columnMenu={ColumnMenu}
      />

      {report.years.map((year) => (
        <Column key={year} title={year}>
          {QUARTERS.map((q, idx) => (
            <Column
              key={`${year}_q${idx + 1}`}
              field={`${year}_q${idx + 1}`}
              title={q}
              format="{0:n0}"
              width="100px"
              filter="numeric"
              columnMenu={ColumnMenu}
            />
          ))}
        </Column>
      ))}
    </Grid>
  );
}
