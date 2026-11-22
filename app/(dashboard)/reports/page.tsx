
"use client";

import { useMemo, useState } from "react";
import {
    ReactGrid,
    type Column,
    type Row,
    type CellChange,
} from "@silevis/reactgrid";
import "@silevis/reactgrid/styles.css";
import ReportsData from "@/components/reports/report.json"
import DepartmentDropdown from "@/components/reports/dropdown"
import { reportDefinitions } from "@/components/reports/rowHeader";

type QuarterValues = {
    year: number;
    q1: number;
    q2: number;
    q3: number;
    q4: number;
};

const columns: Column[] = [
    { columnId: "label", width: 300 },

    // Year summary
    { columnId: "year", width: 200 },

    // Quarterly breakdown
    { columnId: "q1", width: 150 },
    { columnId: "q2", width: 150 },
    { columnId: "q3", width: 150 },
    { columnId: "q4", width: 150 },

    // Annual total
    { columnId: "total", width: 300 },
];


type QuarterlyValues = {
    year: number;
    q1: number;
    q2: number;
    q3: number;
    q4: number;
};

type FinancialData = {
    sales: QuarterlyValues;
    otherIncome: QuarterlyValues;
    costOfSales: QuarterlyValues;
    employeeCost: QuarterlyValues;
    operatingExpenses: QuarterlyValues;
    depreciation: QuarterlyValues;
    interest: QuarterlyValues;
    tax: QuarterlyValues;
    accountsReceivable: QuarterlyValues;
    accountsPayable: QuarterlyValues;
    operatingCashFlow: QuarterlyValues;
    investingCashFlow: QuarterlyValues;
    financingCashFlow: QuarterlyValues;
};

type OperationalData = {
    unitsSold: QuarterlyValues;
    unitsReturned: QuarterlyValues;
    totalOrders: QuarterlyValues;
    completedOrders: QuarterlyValues;
    pendingOrders: QuarterlyValues;
    cancelledOrders: QuarterlyValues;
    newCustomers: QuarterlyValues;
    existingCustomers: QuarterlyValues;
    activeCustomers: QuarterlyValues;
    salesTarget: QuarterlyValues;
    salesRepresentatives: QuarterlyValues;
    deliveries: QuarterlyValues;
    successfulDeliveries: QuarterlyValues;
    inventoryOpening: QuarterlyValues;
    inventoryReceived: QuarterlyValues;
    inventoryClosing: QuarterlyValues;
    returnOrders: QuarterlyValues;
};

type SalesData = {
    totalSales: QuarterlyValues;
    grossSales: QuarterlyValues;
    netSales: QuarterlyValues;
    salesReturns: QuarterlyValues;
    salesDiscount: QuarterlyValues;
    salesTarget: QuarterlyValues;
    salesAchieved: QuarterlyValues;
    salesGrowth: QuarterlyValues;
    salesVariance: QuarterlyValues;
    averageOrderValue: QuarterlyValues;
    totalOrders: QuarterlyValues;
    newCustomers: QuarterlyValues;
    existingCustomers: QuarterlyValues;
    salesLeads: QuarterlyValues;
    convertedLeads: QuarterlyValues;
    conversionRate: QuarterlyValues;
    salesRepresentatives: QuarterlyValues;
    topSellingProducts: QuarterlyValues;
    productReturns: QuarterlyValues;
    customerAcquisitionCost: QuarterlyValues;
};

type SalesReportData = {
    financial: FinancialData;
    operational: OperationalData;
    sales: SalesData;
};

const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 0,
    }).format(value);

const sum = (...values: number[]) =>
    values.reduce((total, value) => total + value, 0);

export default function FinancialReport() {
    const [data, setData] = useState<SalesReportData>(ReportsData);
    const [selectedReport, setSelectedReport] = useState<"financial" | "operational" | "sales">("financial");

    type ReportType = "financial" | "operational" | "sales";

    function calculateReport(
        data: {
            financial: FinancialData;
            operational: OperationalData;
            sales: SalesData;
        },
        selectedReport: ReportType
    ) {
        type Quarter = "q1" | "q2" | "q3" | "q4";
        const quarters: Quarter[] = ["q1", "q2", "q3", "q4"];

        const result: Record<string, QuarterValues> = {};

        const definitions: Record<string, string[]> = {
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
                "salesGrowth",
                "targetAchievement",
                "averageOrderValue",
                "conversionRate",
                "salesVariance",
            ],
        };

        definitions[selectedReport].forEach((key) => {
            result[key] = { year: 0, q1: 0, q2: 0, q3: 0, q4: 0 };
        });

        quarters.forEach((q) => {
            switch (selectedReport) {

                // FINANCIAL REPORT
                case "financial": {
                    const d = data.financial;

                    const revenue = d.sales[q] + d.otherIncome[q];
                    const grossProfit = revenue - d.costOfSales[q];

                    const ebitda =
                        grossProfit -
                        d.employeeCost[q] -
                        d.operatingExpenses[q];

                    const ebit = ebitda - d.depreciation[q];
                    const pbt = ebit - d.interest[q];
                    const netProfit = pbt - d.tax[q];

                    result.revenue[q] = revenue;
                    result.grossProfit[q] = grossProfit;
                    result.ebitda[q] = ebitda;
                    result.ebit[q] = ebit;
                    result.pbt[q] = pbt;
                    result.netProfit[q] = netProfit;

                    break;
                }

                // OPERATIONAL REPORT
                case "operational": {
                    const d = data.operational;

                    const orderCompletionRate =
                        d.totalOrders[q] > 0
                            ? (d.completedOrders[q] / d.totalOrders[q]) * 100
                            : 0;

                    const pendingOrderRate =
                        d.totalOrders[q] > 0
                            ? (d.pendingOrders[q] / d.totalOrders[q]) * 100
                            : 0;

                    const cancellationRate =
                        d.totalOrders[q] > 0
                            ? (d.cancelledOrders[q] / d.totalOrders[q]) * 100
                            : 0;

                    const deliverySuccessRate =
                        d.deliveries[q] > 0
                            ? (d.successfulDeliveries[q] / d.deliveries[q]) * 100
                            : 0;

                    const inventoryAvailable =
                        d.inventoryOpening[q] + d.inventoryReceived[q];

                    const returnRate =
                        d.unitsSold[q] > 0
                            ? (d.unitsReturned[q] / d.unitsSold[q]) * 100
                            : 0;

                    result.orderCompletionRate[q] = orderCompletionRate;
                    result.pendingOrderRate[q] = pendingOrderRate;
                    result.cancellationRate[q] = cancellationRate;
                    result.deliverySuccessRate[q] = deliverySuccessRate;
                    result.inventoryAvailable[q] = inventoryAvailable;
                    result.returnRate[q] = returnRate;

                    break;
                }

                // SALES REPORT
                case "sales": {
                    const d = data.sales;

                    const netSales =
                        d.grossSales[q] -
                        d.salesReturns[q] -
                        d.salesDiscount[q];

                    const salesGrowth =
                        d.totalSales[q] > 0
                            ? (d.salesGrowth[q])
                            : 0;

                    const targetAchievement =
                        d.salesTarget[q] > 0
                            ? (d.salesAchieved[q] / d.salesTarget[q]) * 100
                            : 0;

                    const averageOrderValue =
                        d.totalOrders[q] > 0
                            ? d.totalSales[q] / d.totalOrders[q]
                            : 0;

                    const conversionRate =
                        d.salesLeads[q] > 0
                            ? (d.convertedLeads[q] / d.salesLeads[q]) * 100
                            : 0;

                    const salesVariance =
                        d.salesAchieved[q] - d.salesTarget[q];

                    result.netSales[q] = netSales;
                    result.salesGrowth[q] = salesGrowth;
                    result.targetAchievement[q] = targetAchievement;
                    result.averageOrderValue[q] = averageOrderValue;
                    result.conversionRate[q] = conversionRate;
                    result.salesVariance[q] = salesVariance;

                    break;
                }
            }
        });

        return result;
    }

    const rows = useMemo(() => {
        const quarterKeys = ["year", "q1", "q2", "q3", "q4"] as const;
        const header: Row = {
            rowId: "header",
            height: 38,
            cells: ["Reports", "Year", "Q1", "Q2", "Q3", "Q4", "Annual Total"].map(
                (text) => ({
                    type: "header",
                    text: String(text),
                    className: "flex justify-center",
                    style: {
                        background: "#1e293b",
                        color: "#ffffff",
                    },
                })
            ),
        };



        const getValue = (
            id: string,
            q: typeof quarterKeys[number]
        ) => {
            const reportData = data[selectedReport] as Record<
                string,
                QuarterValues
            >;

            // Source data
            const sourceValue = reportData?.[id];

            if (
                sourceValue &&
                typeof sourceValue === "object" &&
                q in sourceValue
            ) {
                return sourceValue[q] ?? 0;
            }

            // Calculated data
            const calculated = calculateReport(data, selectedReport);

            return calculated[id]?.[q] ?? 0;
        };


        const financialRows: Row[] = reportDefinitions?.[selectedReport].map((item) => {
            const values = quarterKeys.map((q) => getValue(item.id, q));
            const annual = sum(...values);

            const highlight = item.bold;

            const cellStyle = {
                background: highlight ? "#f0f5ff" : "#ffffff",
                color: item.id === "netProfit" ? "#166534" : "#263445",
            };

            return {
                rowId: item.id,
                height: 32,
                cells: [
                    {
                        type: "text" as const,
                        text: item.label,
                        nonEditable: true,
                        style: cellStyle,
                    },
                    ...values.map((value) => ({
                        type: "number" as const,
                        value,
                        nonEditable: !item.editable,
                        style: {
                            ...cellStyle,
                            color: item.editable ? "#2563eb" : "#263445",
                        },
                    })),
                    {
                        type: "number" as const,
                        value: annual,
                        nonEditable: true,
                        style: {
                            ...cellStyle,
                            color: "#166534",
                        },
                    },
                ],
            };
        });

        return [header, ...financialRows];
    }, [data, selectedReport]);

    const onCellsChanged = (changes: CellChange[]) => {
        setData((previous) => {
            const reportData = previous[selectedReport] as Record<
                string,
                QuarterValues
            >;

            const updatedReportData = { ...reportData };

            changes.forEach((change) => {
                const rowId = String(change.rowId);
                const columnId = String(change.columnId);

                // Only quarterly cells are editable
                if (!["q1", "q2", "q3", "q4"].includes(columnId)) {
                    return;
                }

                const newValue = Number(
                    (change.newCell as { value?: number }).value
                );

                if (!Number.isFinite(newValue)) return;

                // Only update source rows
                if (!(rowId in updatedReportData)) return;

                updatedReportData[rowId] = {
                    ...updatedReportData[rowId],
                    [columnId]: newValue,
                };
            });

            return {
                ...previous,
                [selectedReport]: updatedReportData,
            };
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <div className="mx-auto max-w-[1200px] space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            Profit & Loss Statement
                        </h1>
                        <p className="text-sm text-slate-500">
                            Quarterly {selectedReport} Performance · FY 2026–27
                        </p>
                    </div>

                    <span>
                        <DepartmentDropdown selectedReport={selectedReport} setSelectedReport={setSelectedReport} />
                    </span>
                    <span className="rounded-md bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                        Currency: INR (₹)
                    </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <div className="min-w-[100%]">
                            <ReactGrid
                                rows={rows}
                                columns={columns}
                                onCellsChanged={onCellsChanged}
                                enableRangeSelection
                                enableFillHandle
                                stickyLeftColumns={1}
                            />
                        </div>
                    </div>
                </div>

                <p className="text-xs text-slate-500">
                    Blue values are editable. Calculated values and annual totals
                    update automatically. All amounts are in Indian Rupees.
                </p>
            </div>
        </div>
    );
}
