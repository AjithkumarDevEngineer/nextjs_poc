
"use client";

import React, { useMemo, useState } from "react";

import {
    ReactGrid,
    type Column,
    type Row,
    type CellChange
} from "@silevis/reactgrid";

import "@silevis/reactgrid/styles.css";

import ReportsData from "@/components/reports/report.json";
import { ReportDefinition, reportDefinitions } from "@/components/reports/reportDefinition";
import { ExpandBodyTemplate, ExpandHeaderTemplate } from "@/components/reports/ExpandReactGridTemplate";
import { YearKey, Quarter, ReportType, AllYearsData, SalesReportData, QuarterlyValues, FinancialData, OperationalData, SalesData, ExpandHeaderCell } from "@/components/interface/reactGridInterface";
import { QUARTERS, REPORT_TYPES, useColumnsData, YEARS } from "@/components/reports/reactgridColumns";
import { useRowsData } from "@/components/reports/reactgridRows";


// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------





// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function FinancialReport() {


    // JSON DATA

    const [allData, setAllData] = useState<AllYearsData>(
        ReportsData as unknown as AllYearsData
    );

    const [expandedYears, setExpandedYears] = useState<
        Record<YearKey, boolean>
    >({
        "2025": true,
        "2026": false,
    });

    const columns = useColumnsData({ expandedYears: expandedYears });
    const rows = useRowsData({ expandedYears: expandedYears, setExpandedYears: setExpandedYears, allData: allData });


    // --------------------------------------------------
    // DYNAMIC COLUMNS
    // --------------------------------------------------



    // --------------------------------------------------
    // CALCULATE REPORT
    // --------------------------------------------------



    // --------------------------------------------------
    // GET VALUE
    // --------------------------------------------------



    // --------------------------------------------------
    // GENERATE GRID ROWS
    // --------------------------------------------------



    // --------------------------------------------------
    // UPDATE EDITABLE CELLS
    // --------------------------------------------------

    const onCellsChanged = (changes: CellChange[]) => {

        setAllData(previous => {

            const updated: AllYearsData = {
                ...previous,
            };

            changes.forEach(change => {

                const rowId = String(change.rowId);

                const columnId = String(change.columnId);

                // IGNORE GROUP HEADERS

                if (!rowId.includes("::")) {
                    return;
                }

                // GET REPORT AND ROW ID

                const [reportName, itemId] = rowId.split("::");

                if (!REPORT_TYPES.includes(reportName as ReportType)) {
                    return;
                }

                const report = reportName as ReportType;

                // GET YEAR AND QUARTER

                const parts = columnId.split("-");

                if (parts.length !== 2) {
                    return;
                }

                const year = parts[0] as YearKey;

                const quarter = parts[1] as Quarter;

                if (!YEARS.includes(year)) {
                    return;
                }

                if (!QUARTERS.includes(quarter)) {
                    return;
                }

                // CHECK EDITABLE ROW

                const definition = reportDefinitions[report]
                    .find(item => item.id === itemId);

                if (!definition?.editable) {
                    return;
                }

                // GET NEW VALUE

                const newValue = Number(
                    (change.newCell as { value?: number }).value
                );

                if (!Number.isFinite(newValue)) {
                    return;
                }

                // GET REPORT DATA

                const yearData = updated[year];

                const reportData = yearData[report] as unknown as
                    Record<string, QuarterlyValues>;

                const source = reportData[itemId];

                // CALCULATED ROWS ARE NOT EDITABLE

                if (!source) {
                    return;
                }

                // UPDATE JSON

                const updatedReportData = {

                    ...reportData,

                    [itemId]: {

                        ...source,

                        [quarter]: newValue,

                    },

                };

                updated[year] = {

                    ...yearData,

                    [report]: updatedReportData,

                };

            });

            return updated;

        });

    };

    // --------------------------------------------------
    // UI
    // --------------------------------------------------

    return (

        <div className="min-h-screen bg-slate-50 p-6">

            <div className="mx-auto max-w-[1600px] space-y-5">

                {/* TITLE */}

                <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Business Reports
                        </h1>

                        <p className="text-sm text-slate-500">
                            Financial · Operational · Sales Performance
                            {" "}FY 2025–26
                        </p>

                    </div>

                    <span className="rounded-md bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                        Currency: INR (₹)
                    </span>

                </div>

                {/* REACT GRID */}

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                    <div className="overflow-x-auto">

                        <ReactGrid

                            rows={rows}

                            columns={columns}

                            onCellsChanged={onCellsChanged}

                            customCellTemplates={{

                                header: new ExpandHeaderTemplate(),

                                body: new ExpandBodyTemplate(),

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

                    Blue values are editable. Calculated values and annual
                    totals are read-only. Expand or collapse 2025 and 2026
                    from the column header. Expand or collapse Financial,
                    Operational and Sales from the row header.

                    All amounts are in Indian Rupees.

                </p>

            </div>

        </div>

    );

}
