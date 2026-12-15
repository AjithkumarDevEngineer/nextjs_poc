
"use client";

import { useState } from "react";
import { ReactGrid, type CellChange } from "@silevis/reactgrid";
import "@silevis/reactgrid/styles.css";
import ReportsData from "@/components/reports/report.json";
import { reportDefinitions } from "@/components/reports/rowHeader";
import { ExpandBodyTemplate, ExpandHeaderTemplate } from "@/components/reports/ExpandReactGridTemplate";
import { YearKey, Quarter, ReportType, AllYearsData, QuarterlyValues } from "@/components/interface/reactGridInterface";
import { QUARTERS, REPORT_TYPES, useColumnsData, YEARS } from "@/components/reports/reactgridColumns";
import { useRowsData } from "@/components/reports/reactgridRows";


export default function FinancialReport() {

    const [allData, setAllData] = useState<AllYearsData>(ReportsData as unknown as AllYearsData
    );

    const [expandedYears, setExpandedYears] = useState<Record<YearKey, boolean>
    >({
        "2025": true, "2026": false,
    });

    const columns = useColumnsData({ expandedYears: expandedYears });
    const rows = useRowsData({ expandedYears: expandedYears, setExpandedYears: setExpandedYears, allData: allData });

const onCellsChanged = (changes: CellChange[]) => {
    setAllData(previous => {
        const updated: AllYearsData = structuredClone(previous);

        changes.forEach(change => {
            const rowId = String(change.rowId);
            const columnId = String(change.columnId);

            if (!rowId.includes("::")) return;

            const [reportName, itemId] = rowId.split("::");
            if (!REPORT_TYPES.includes(reportName as ReportType)) return;

            const [year, quarter] = columnId.split("-");
            if (
                !YEARS.includes(year as YearKey) ||
                !QUARTERS.includes(quarter as Quarter)
            ) return;

            const report = reportName as ReportType;
            const definition =
                reportDefinitions[report].find(item => item.id === itemId);

            if (!definition?.editable) return;

            const cell = change.newCell as {
                value?: number | string;
                text?: number | string;
            };

            const rawValue = cell.value ?? cell.text;
            const newValue =
                typeof rawValue === "string"
                    ? Number(rawValue.replace(/,/g, "").trim())
                    : Number(rawValue);

            if (!Number.isFinite(newValue)) return;

            const yearData = updated[year as YearKey];
            const reportData =
                yearData[report] as unknown as Record<string, QuarterlyValues>;
            const source = reportData?.[itemId];

            if (!source) return;

            updated[year as YearKey] = {
                ...yearData,
                [report]: {
                    ...reportData,
                    [itemId]: {
                        ...source,
                        [quarter as Quarter]: newValue,
                    },
                },
            };
        });

        return updated;
    });
};

    console.log("rows", rows);
    console.log("columns", columns);
    console.log("allData", allData);


    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="mx-auto max-w-[1600px] space-y-5">
                {/* TITLE */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Business Reports</h1>
                        <p className="text-sm text-slate-500">Financial · Operational · Sales Performance {" "}FY 2025–26</p>
                    </div>
                    <span className="rounded-md bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">Currency: INR (₹) </span>
                </div>
                {/* REACT GRID */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <ReactGrid
                            rows={rows}
                            columns={columns}
                            onCellsChanged={onCellsChanged}
                            customCellTemplates={{
                                header: ExpandHeaderTemplate,
                                body: ExpandBodyTemplate,
                            }}
                            enableRangeSelection
                            enableFillHandle
                            stickyTopRows={1}
                            stickyLeftColumns={1}
                        />
                    </div>
                </div>
                {/* FOOTER */}
                <p className="text-xs text-slate-500">
                    Blue values are editable. Calculated values and annual totals are read-only. Expand or collapse 2025 and 2026 from the column header. Expand or collapse Financial, Operational and Sales from the row header.
                    All amounts are in Indian Rupees.
                </p>
            </div>
        </div>

    );

}
