export type ReportType = "financial" | "operational" | "sales";

export interface ReportDefinition {
    id: string;
    label: string;
    bold?: boolean;
    editable: boolean;
}

export const reportDefinitions: Record<ReportType, ReportDefinition[]> = {
    financial: [
        { id: "sales", label: "Sales", editable: true },
        { id: "otherIncome", label: "Other Income", editable: true },
        { id: "revenue", label: "Revenue", bold: true, editable: false },
        { id: "costOfSales", label: "Cost of Sales", editable: true },
        { id: "grossProfit", label: "Gross Profit", bold: true, editable: false },
        { id: "employeeCost", label: "Employee Cost", editable: true },
        { id: "operatingExpenses", label: "Operating Expenses", editable: true },
        { id: "ebitda", label: "EBITDA", bold: true, editable: false },
        { id: "depreciation", label: "Depreciation", editable: true },
        { id: "ebit", label: "EBIT", bold: true, editable: false },
        { id: "interest", label: "Interest", editable: true },
        { id: "pbt", label: "Profit Before Tax", bold: true, editable: false },
        { id: "tax", label: "Tax", editable: true },
        { id: "netProfit", label: "Net Profit", bold: true, editable: false },
        { id: "accountsReceivable", label: "Accounts Receivable", editable: true },
        { id: "accountsPayable", label: "Accounts Payable", editable: true },
        { id: "operatingCashFlow", label: "Operating Cash Flow", editable: true },
        { id: "investingCashFlow", label: "Investing Cash Flow", editable: true },
        { id: "financingCashFlow", label: "Financing Cash Flow", editable: true },
    ],

    operational: [
        { id: "unitsSold", label: "Units Sold", editable: true },
        { id: "unitsReturned", label: "Units Returned", editable: true },
        { id: "totalOrders", label: "Total Orders", editable: true },
        { id: "completedOrders", label: "Completed Orders", editable: true },
        { id: "pendingOrders", label: "Pending Orders", editable: true },
        { id: "cancelledOrders", label: "Cancelled Orders", editable: true },
        { id: "orderCompletionRate", label: "Order Completion Rate", bold: true, editable: false },
        { id: "pendingOrderRate", label: "Pending Order Rate", editable: false },
        { id: "cancellationRate", label: "Cancellation Rate", editable: false },
        { id: "newCustomers", label: "New Customers", editable: true },
        { id: "existingCustomers", label: "Existing Customers", editable: true },
        { id: "activeCustomers", label: "Active Customers", editable: true },
        { id: "salesTarget", label: "Sales Target", editable: true },
        { id: "salesRepresentatives", label: "Sales Representatives", editable: true },
        { id: "deliveries", label: "Deliveries", editable: true },
        { id: "successfulDeliveries", label: "Successful Deliveries", editable: true },
        { id: "deliverySuccessRate", label: "Delivery Success Rate", editable: false },
        { id: "inventoryOpening", label: "Opening Inventory", editable: true },
        { id: "inventoryReceived", label: "Inventory Received", editable: true },
        { id: "inventoryAvailable", label: "Inventory Available", editable: false },
        { id: "inventoryClosing", label: "Closing Inventory", editable: true },
        { id: "returnOrders", label: "Return Orders", editable: true },
        { id: "returnRate", label: "Return Rate", editable: false },
    ],

    sales: [
        { id: "grossSales", label: "Gross Sales", editable: true },
        { id: "salesReturns", label: "Sales Returns", editable: true },
        { id: "salesDiscount", label: "Sales Discount", editable: true },
        { id: "netSales", label: "Net Sales", bold: true, editable: false },
        { id: "totalSales", label: "Total Sales", editable: true },
        { id: "salesTarget", label: "Sales Target", editable: true },
        { id: "salesAchieved", label: "Sales Achieved", editable: true },
        { id: "salesGrowth", label: "Sales Growth", editable: true },
        { id: "targetAchievement", label: "Target Achievement", editable: false },
        { id: "salesVariance", label: "Sales Variance", editable: false },
        { id: "averageOrderValue", label: "Average Order Value", editable: false },
        { id: "totalOrders", label: "Total Orders", editable: true },
        { id: "newCustomers", label: "New Customers", editable: true },
        { id: "existingCustomers", label: "Existing Customers", editable: true },
        { id: "salesLeads", label: "Sales Leads", editable: true },
        { id: "convertedLeads", label: "Converted Leads", editable: true },
        { id: "conversionRate", label: "Conversion Rate", editable: false },
        { id: "salesRepresentatives", label: "Sales Representatives", editable: true },
        { id: "topSellingProducts", label: "Top Selling Products", editable: true },
        { id: "productReturns", label: "Product Returns", editable: true },
        { id: "customerAcquisitionCost", label: "Customer Acquisition Cost", editable: true },
    ],
};