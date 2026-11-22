type ReportType = "financial" | "operational" | "sales";

interface DepartmentDropdownProps {
    selectedReport: ReportType;
    setSelectedReport: React.Dispatch<React.SetStateAction<ReportType>>;
}

export default function DepartmentDropdown({
    selectedReport = "financial",
    setSelectedReport
}: DepartmentDropdownProps) {
    const departments: string[] = ["financial", "operational", "sales"];

    return (
        <div className="w-72 flex items-center gap-4">
            <h1 className="w-32">Select Report</h1>
            <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value as ReportType)}
                className="w-40 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
                {departments.map((item) => (
                    <option key={item} value={item}>
                        {item}
                    </option>
                ))}
            </select>
        </div>
    );
}