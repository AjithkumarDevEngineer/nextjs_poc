import { Cell } from "@silevis/reactgrid";

export type Quarter = "q1" | "q2" | "q3" | "q4";
export type YearKey = "2025" | "2026";

export type QuarterlyValues = {
    year?: number;
    q1: number;
    q2: number;
    q3: number;
    q4: number;
};

export type SalesReportData = {
    [key in ReportType]: FinancialData | OperationalData | SalesData;
};

export type AllYearsData = Record<YearKey, SalesReportData>;


export type ReportType = "financial" | "operational" | "sales";

export interface ExpandBodyCell extends Cell {
    type: "body";
    text: string;
    reportType?: ReportType;
    colspan?: number;
    rowspan?: number;
    expanded?: boolean;
    onToggle?: () => void;
}
export interface ExpandHeaderCell extends Cell {
    type: "header";
    text: string;
    colspan?: number;
    rowspan?: number;
    expanded?: boolean;
    onToggle?: () => void;
}


export type FinancialData = {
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
    q1: number;
    q2: number;
    q3: number;
    q4: number;
};

export type OperationalData = {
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
    q1: number;
    q2: number;
    q3: number;
    q4: number;
};

export type SalesData = {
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
    q1: number;
    q2: number;
    q3: number;
    q4: number;
};

