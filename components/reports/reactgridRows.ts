// --------------------------------------------------
// TOGGLE YEAR
// --------------------------------------------------

import { useMemo, useState } from "react";
import { AllYearsData, ExpandHeaderCell, FinancialData, OperationalData, Quarter, QuarterlyValues, ReportType, SalesData, SalesReportData, YearKey } from "../interface/reactGridInterface";
import { Row } from "@silevis/reactgrid";
import { QUARTERS, REPORT_TYPES, sum, useColumnsData, YEARS } from "./reactgridColumns";
import { ReportDefinition, reportDefinitions } from "./rowHeader";


const getValue = (
    year: YearKey,
    report: ReportType,
    id: string,
    quarter: Quarter,
    allData: AllYearsData
): number => {

    const yearData = allData[year];

    const reportData = yearData[report] as unknown as
        Record<string, QuarterlyValues>;

    const sourceValue = reportData?.[id];

    // DIRECT JSON VALUE

    if (
        sourceValue &&
        typeof sourceValue === "object"
    ) {

        return sourceValue[quarter] ?? 0;

    }

    // CALCULATED VALUE

    const calculated = calculateReport(
        yearData,
        report
    );

    return calculated[id]?.[quarter] ?? 0;

};

function calculateReport(
    data: SalesReportData,
    report: ReportType
): Record<string, QuarterlyValues> {

    const result: Record<string, QuarterlyValues> = {};

    const definitions: Record<ReportType, string[]> = {

        financial: [
            "revenue",
            "grossProfit",
            "ebitda",
            "ebit",
            "pbt",
            "netProfit",
        ],

        operational: [
            "orderCompletionRate",
            "pendingOrderRate",
            "cancellationRate",
            "deliverySuccessRate",
            "inventoryAvailable",
            "returnRate",
        ],

        sales: [
            "netSales",
            "targetAchievement",
            "salesGrowth",
            "averageOrderValue",
            "conversionRate",
            "salesVariance",
        ],
    };

    definitions[report].forEach(key => {

        result[key] = {
            q1: 0,
            q2: 0,
            q3: 0,
            q4: 0,
        };

    });

    QUARTERS.forEach((q: keyof QuarterlyValues) => {

        switch (report) {

            // FINANCIAL

            case "financial": {

                // Ensure d is FinancialData
                const d = data.financial as FinancialData;
                const financialquarter1 = d.q1;
                const financialquarter2 = d.q2;
                const financialquarter3 = d.q3;
                const financialquarter4 = d.q4;

                const revenue =
                    (d.sales?.[q] ?? 0) +
                    (d.otherIncome?.[q] ?? 0);

                const grossProfit =
                    revenue -
                    (d.costOfSales?.[q] ?? 0);

                const ebitda =
                    grossProfit -
                    (d.employeeCost?.[q] ?? 0) -
                    (d.operatingExpenses?.[q] ?? 0);

                const ebit =
                    ebitda -
                    (d.depreciation?.[q] ?? 0);

                const pbt =
                    ebit -
                    (d.interest?.[q] ?? 0);

                const netProfit =
                    pbt -
                    (d.tax?.[q] ?? 0);

                result.revenue[q] = revenue;
                result.grossProfit[q] = grossProfit;
                result.ebitda[q] = ebitda;
                result.ebit[q] = ebit;
                result.pbt[q] = pbt;
                result.netProfit[q] = netProfit;

                break;
            }

            // OPERATIONAL

            case "operational": {

                const d = data.operational as OperationalData;
                const operationalquarter1 = d.q1;
                const operationalquarter2 = d.q2;
                const operationalquarter3 = d.q3;
                const operationalquarter4 = d.q4;

                const totalOrders =
                    d.totalOrders?.[q] ?? 0;

                const orderCompletionRate =
                    totalOrders > 0
                        ? ((d.completedOrders?.[q] ?? 0) / totalOrders) * 100
                        : 0;

                const pendingOrderRate =
                    totalOrders > 0
                        ? ((d.pendingOrders?.[q] ?? 0) / totalOrders) * 100
                        : 0;

                const cancellationRate =
                    totalOrders > 0
                        ? ((d.cancelledOrders?.[q] ?? 0) / totalOrders) * 100
                        : 0;

                const deliveries =
                    d.deliveries?.[q] ?? 0;

                const deliverySuccessRate =
                    deliveries > 0
                        ? ((d.successfulDeliveries?.[q] ?? 0) / deliveries) * 100
                        : 0;

                const inventoryAvailable =
                    (d.inventoryOpening?.[q] ?? 0) +
                    (d.inventoryReceived?.[q] ?? 0);

                const unitsSold =
                    d.unitsSold?.[q] ?? 0;

                const returnRate =
                    unitsSold > 0
                        ? ((d.unitsReturned?.[q] ?? 0) / unitsSold) * 100
                        : 0;

                result.orderCompletionRate[q] = orderCompletionRate;
                result.pendingOrderRate[q] = pendingOrderRate;
                result.cancellationRate[q] = cancellationRate;
                result.deliverySuccessRate[q] = deliverySuccessRate;
                result.inventoryAvailable[q] = inventoryAvailable;
                result.returnRate[q] = returnRate;

                break;
            }

            // SALES

            case "sales": {

                const d = data.sales as SalesData;
                const salesquarter1 = d.q1;
                const salesquarter2 = d.q2;
                const salesquarter3 = d.q3;
                const salesquarter4 = d.q4;

                const netSales =
                    (d.grossSales?.[q] ?? 0) -
                    (d.salesReturns?.[q] ?? 0) -
                    (d.salesDiscount?.[q] ?? 0);

                const salesTarget =
                    d.salesTarget?.[q] ?? 0;

                const targetAchievement =
                    salesTarget > 0
                        ? ((d.salesAchieved?.[q] ?? 0) / salesTarget) * 100
                        : 0;

                const totalOrders =
                    d.totalOrders?.[q] ?? 0;

                const averageOrderValue =
                    totalOrders > 0
                        ? (d.totalSales?.[q] ?? 0) / totalOrders
                        : 0;

                const salesLeads =
                    d.salesLeads?.[q] ?? 0;

                const conversionRate =
                    salesLeads > 0
                        ? ((d.convertedLeads?.[q] ?? 0) / salesLeads) * 100
                        : 0;

                const salesVariance =
                    (d.salesAchieved?.[q] ?? 0) -
                    salesTarget;

                result.netSales[q] = netSales;
                result.targetAchievement[q] = targetAchievement;
                result.salesGrowth[q] = d.salesGrowth?.[q] ?? 0;
                result.averageOrderValue[q] = averageOrderValue;
                result.conversionRate[q] = conversionRate;
                result.salesVariance[q] = salesVariance;

                break;
            }

        }

    });

    return result;
}

export const useRowsData = ({ expandedYears, setExpandedYears, allData }: { expandedYears: Record<string, boolean>; setExpandedYears: React.Dispatch<React.SetStateAction<Record<string, boolean>>>; allData: AllYearsData }) => {
    // YEAR EXPANSION
    const columns = useColumnsData({ expandedYears });


    // REPORT ROW EXPANSION

    const [expandedReports, setExpandedReports] = useState<
        Record<ReportType, boolean>
    >({
        financial: true,
        operational: true,
        sales: true,
    });
    const rows = useMemo<Row[]>(() => {

        // COLUMN HEADER

        const quarterHeader: Row = {

            rowId: "quarter-header",

            height: 36,

            cells: [

                {
                    type: "header",
                    text: "",
                },

                ...YEARS.flatMap(year => {

                    const isExpanded = expandedYears[year];

                    const quarterCells = isExpanded
                        ? QUARTERS.map(q => ({
                            type: "header" as const,
                            text: q.toUpperCase(),
                            style: {
                                background: "#e2e8f0",
                                fontWeight: "bold",
                            },
                        }))
                        : [];

                    return [

                        {
                            type: "header" as const,
                            text: year,
                            expanded: isExpanded,
                            onToggle: () => setExpandedYears(previous => ({
                                ...previous,
                                [year]: !previous[year],
                            })),
                            style: {
                                background: "#e2e8f0",
                                fontWeight: "bold",                                
                                color: "#ffffff",
                            },
                        },

                        ...quarterCells,

                    ];

                }),

            ],

        };

        // DATA ROWS

        const dataRows: Row[] = [];

        REPORT_TYPES.forEach(report => {

            // ------------------------------------------
            // REPORT GROUP HEADER
            // ------------------------------------------

            dataRows.push({

                rowId: `${report}-group-header`,

                height: 36,

                cells: [

                    {
                        type: "header",
                        text: report.toUpperCase(),
                        expanded: expandedReports[report],
                        onToggle: () => setExpandedReports(previous => ({
                            ...previous,
                            [report]: !previous[report],
                        })),
                        style: {
                            background: "#ffffff",
                        },
                    } as ExpandHeaderCell,

                    ...columns.slice(1).map(() => ({

                        type: "header" as const,

                        text: "",

                        style: {
                            background: "#ffffff",
                        },

                    })),

                ],

            });

            // ------------------------------------------
            // COLLAPSED REPORT
            // ------------------------------------------

            if (!expandedReports[report]) {
                return;
            }

            // ------------------------------------------
            // REPORT DETAIL ROWS
            // ------------------------------------------

            reportDefinitions[report].forEach((item: ReportDefinition) => {

                const cellStyle = {

                    background: item.bold
                        ? "#f0f5ff"
                        : "#ffffff",

                    // color: "#263445",

                };

                const yearCells = YEARS.flatMap(year => {

                    // QUARTER CELLS

                    const quarterlyCells = expandedYears[year]

                        ? QUARTERS.map(q => {

                            const value = getValue(
                                year,
                                report,
                                item.id,
                                q,
                                allData
                            );

                            return {

                                type: "number" as const,

                                value,

                                nonEditable: !item.editable,

                                style: {
                                    ...cellStyle,

                                    color: item.editable
                                        ? "#2563eb"
                                        : "#263445",
                                },

                            };

                        })

                        : [];

                    // ANNUAL TOTAL

                    const annual = sum(
                        ...QUARTERS.map(q =>
                            getValue(
                                year,
                                report,
                                item.id,
                                q,
                                allData
                            )
                        )
                    );

                    const annualCell = {

                        type: "number" as const,

                        value: annual,

                        nonEditable: true,

                        style: {
                            ...cellStyle,
                            color: "#166534",
                        },

                    };

                    return [
                        annualCell,
                        ...quarterlyCells,
                    ];

                });

                dataRows.push({

                    // Unique ID because different reports
                    // can have the same source field name.

                    rowId: `${report}::${item.id}`,

                    height: 34,

                    cells: [

                        {
                            type: "text" as const,
                            text: item.label,
                            nonEditable: true,
                            style: cellStyle,
                        },

                        ...yearCells,

                    ],

                });

            });

        });

        return [
            quarterHeader,
            ...dataRows,
        ];

    }, [
        allData,
        expandedYears,
        expandedReports,
        columns,
    ]);
    return rows;
}