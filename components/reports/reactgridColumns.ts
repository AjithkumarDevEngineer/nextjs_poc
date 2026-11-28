
import { Column, Row } from "@silevis/reactgrid";
import { useMemo } from "react";
import { Quarter, ReportType, YearKey } from "../interface/reactGridInterface";

export const YEARS: YearKey[] = ["2025", "2026"];
export const QUARTERS: Quarter[] = ["q1", "q2", "q3", "q4"];

export const REPORT_TYPES: ReportType[] = [
    "financial",
    "operational",
    "sales",
];

export const sum = (...values: number[]) =>
    values.reduce((total, value) => total + value, 0);


interface ColumnsDataProps {
    expandedYears: Record<string, boolean>;
}

export const useColumnsData = ({
    expandedYears,
}: ColumnsDataProps): Column[] => {

    const columns = useMemo<Column[]>(() => {

        const result: Column[] = [
            {
                columnId: "label",
                width: 280,
            },
        ];

        YEARS.forEach((year) => {

            result.push({
                columnId: year,
                width: 160,
            });

            if (expandedYears[year]) {

                QUARTERS.forEach((quarter) => {

                    result.push({
                        columnId: `${year}-${quarter}`,
                        width: 140,
                    });

                });

            }

        });

        return result;

    }, [expandedYears]);

    return columns;
};

