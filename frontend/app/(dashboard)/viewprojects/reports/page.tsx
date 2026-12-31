"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  ReactGrid,
  type Column,
  type Row,
  type CellChange,
} from "@silevis/reactgrid";

import "@silevis/reactgrid/styles.css";

import type { Year, SectionId } from "@/components/reports/interface";

import {
  SectionToggleCellTemplate,
  YearToggleCellTemplate,
} from "@/components/reports/sectionToggleTemplate";

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

interface ReportChild {
  id: string;
  title: string;
  values: number[];
  metric_id?: number;
}

interface ReportSectionData {
  id: SectionId;
  title: string;
  category_id?: number;
  report_id?: number;
  childrens: ReportChild[];
}

interface ChangedReportRow {
  report_id?: number;
  year: Year;
  category_id?: number;
  metric_id?: number;
  values: Partial<Record<"q1" | "q2" | "q3" | "q4", number>>;
}

// --------------------------------------------------
// INITIAL DATA MERGING
// --------------------------------------------------

function getInitialSections({
  sectionData,
  years,
}: {
  sectionData: Record<string, ReportSectionData[]>;
  years: Year[];
}): ReportSectionData[] {
  const merged = new Map<SectionId, ReportSectionData>();

  years.forEach((year) => {
    const yearSections = sectionData[String(year)] ?? [];


    yearSections.forEach((section) => {
      const sectionId = section.id;

      if (!merged.has(sectionId)) {
        merged.set(sectionId, {
          id: sectionId,
          title: section.title,
          category_id: section.category_id,
          report_id: section.report_id,
          childrens: section.childrens.map((item) => ({
            id: item.id,
            title: item.title,
            metric_id: item.metric_id,
            values: [],
          })),
        });
      }

      const existing = merged.get(sectionId);

      if (!existing) return;

      section.childrens.forEach((item) => {
        const child = existing.childrens.find((child) => child.id === item.id);

        if (child) {
          child.values.push(
            ...QUARTERS.map((_, index) => Number(item.values[index] ?? 0)),
          );
        }
      });
    });
  });

  return Array.from(merged.values());
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function FinancialReport() {

  const [years, setYears] = useState<Year[]>([]);

  // LOADING AND ERROR

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // EXPANDED YEARS

  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>(
    {},
  );

  // EXPANDED SECTIONS

  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    financial: true,
    sales: true,
    operational: true,
  });

  // REPORT DATA

  const [sections, setSections] = useState<ReportSectionData[]>([]);
  const [changedRowsValues, setChangedRowsValues] = useState<
    ChangedReportRow[]
  >([]);

  // --------------------------------------------------
  // FETCH REPORTS API
  // --------------------------------------------------

  useEffect(() => {
    const controller = new AbortController();

    const getReports = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch("/api/viewprojects/reports", {
          method: "GET",
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch reports: ${response.status}`);
        }

        const res = await response.json();

        const data: Record<string, ReportSectionData[]> = res?.data ?? {};

        const fetchedYears = Object.keys(data)
          .map(Number)
          .sort((a, b) => b - a) as Year[];
        // UPDATE YEARS

        setYears(fetchedYears);

        // INITIALIZE EXPANDED YEARS

        setExpandedYears(
          Object.fromEntries(fetchedYears.map((year) => [year, true])),
        );

        // INITIALIZE REPORT SECTIONS
        const initialSections = getInitialSections({
          sectionData: data,
          years: fetchedYears,
        });



        setSections(initialSections);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Error fetching reports:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong while fetching reports.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getReports();

    return () => {
      controller.abort();
    };
  }, []);

  // --------------------------------------------------
  // TOGGLE YEAR
  // --------------------------------------------------

  const toggleYear = useCallback((year: Year) => {
    setExpandedYears((prev) => ({
      ...prev,
      [year]: !prev[year],
    }));
  }, []);

  // --------------------------------------------------
  // TOGGLE SECTION
  // --------------------------------------------------

  const toggleSection = useCallback((sectionId: SectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  }, []);

  // --------------------------------------------------
  // DYNAMIC COLUMNS
  // --------------------------------------------------

  const columns: Column[] = useMemo(
    () => [
      {
        columnId: "report",
        width: 230,
      },

      ...years.flatMap((year) =>
        expandedYears[year]
          ? [
              {
                columnId: `${year}-annual`,
                width: 140,
              },
              ...QUARTERS.map((quarter) => ({
                columnId: `${year}-${quarter}`,
                width: 120,
              })),
            ]
          : [
              {
                columnId: `${year}-annual`,
                width: 140,
              },
            ],
      ),
    ],
    [years, expandedYears],
  );

  // --------------------------------------------------
  // CUSTOM CELL TEMPLATES
  // --------------------------------------------------

  const customCellTemplates = useMemo(
    () => ({
      yearToggle: YearToggleCellTemplate(toggleYear),
      sectionToggle: SectionToggleCellTemplate(toggleSection),
    }),
    [toggleYear, toggleSection],
  );

  // --------------------------------------------------
  // GENERATE ROWS
  // --------------------------------------------------

  const rows: Row[] = useMemo(() => {
    const result: Row[] = [];

    // YEAR HEADER

    result.push({
      rowId: "year-header",
      cells: [
        {
          type: "header",
          text: "Business Reports",
          nonEditable: true,
        },

        ...years.flatMap((year) => {
          const cells: Row["cells"] = [
            {
              type: "yearToggle",
              text: String(year),
              year,
              expanded: !!expandedYears[year],
              nonEditable: true,
            } as unknown as Row["cells"][number],
          ];

          if (expandedYears[year]) {
            cells.push(
              ...QUARTERS.map((quarter) => ({
                type: "header" as const,
                text: quarter,
                nonEditable: true,
              })),
            );
          }

          return cells;
        }),
      ],
    });

    // SECTIONS

    sections.forEach((section) => {
      const isExpanded = !!expandedSections[section.id];

      // PARENT VALUES

      const parentValueCells: Row["cells"] = years.flatMap(
        (year, yearIndex) => {
          const startIndex = yearIndex * QUARTERS.length;

          const values = QUARTERS.map((_, quarterIndex) =>
            section.childrens.reduce(
              (total, item) =>
                total + (item.values[startIndex + quarterIndex] ?? 0),
              0,
            ),
          );

          const annualTotal = values.reduce((a, b) => a + b, 0);

          const cells: Row["cells"] = [
            {
              type: "text",
              text: annualTotal.toLocaleString("en-IN"),
              nonEditable: true,
              style: { color: "#333333" },
            },
          ];

          if (expandedYears[year]) {
            cells.push(
              ...values.map((value) => ({
                type: "number" as const,
                value,
                nonEditable: true,
                style: { color: "#333333" },
              })),
            );
          }

          return cells;
        },
      );

      // PARENT ROW

      result.push({
        rowId: `section-${section.id}`,
        cells: [
          {
            type: "sectionToggle",
            text: section.title,
            sectionId: section.id,
            expanded: isExpanded,
          } as unknown as Row["cells"][number],

          ...parentValueCells,
        ],
      });

      if (!isExpanded) return;

      // CHILD ROWS

      section.childrens.forEach((item) => {
        const valueCells: Row["cells"] = years.flatMap((year, yearIndex) => {
          const startIndex = yearIndex * QUARTERS.length;

          const valuesData = QUARTERS.map(
            (_, quarterIndex) => item.values[startIndex + quarterIndex] ?? 0,
          );

          const annualTotal = valuesData.reduce((a, b) => a + b, 0);

          const cells: Row["cells"] = [
            {
              type: "text",
              text: annualTotal.toLocaleString("en-IN"),
              nonEditable: true,
              style: { color: "#333333" },
            },
          ];

          if (expandedYears[year]) {
            cells.push(
              ...valuesData.map((value) => ({
                type: "number" as const,
                value,
                style: { color: "#eb9b94" },
              })),
            );
          }

          return cells;
        });

        result.push({
          rowId: `child:${section.id}:${item.id}`,
          cells: [
            {
              type: "text",
              text: `${"\u00A0".repeat(9)}${item.title}`,
              nonEditable: true,
              style: { color: "#000" },
            },

            ...valueCells,
          ],
        });
      });
    });

    return result;
  }, [sections, years, expandedYears, expandedSections]);

  // --------------------------------------------------
  // UPDATE QUARTERLY VALUES
  // --------------------------------------------------
  const handleChanges = useCallback(
    (changes: CellChange[]) => {
      setSections((previousSections) => {
        const updatedSections = previousSections.map((section) => ({
          ...section,
          childrens: section.childrens.map((item) => ({
            ...item,
            values: [...item.values],
          })),
        }));

        changes.forEach((change) => {
          if (change.newCell.type !== "number") return;

          const match = String(change.columnId).match(/^(\d{4})-Q([1-4])$/);
          if (!match) return;

          const year = Number(match[1]) as Year;
          const quarter = `q${match[2]}` as "q1" | "q2" | "q3" | "q4";
          const yearIndex = years.indexOf(year);
          if (yearIndex === -1) return;

          const valueIndex = yearIndex * QUARTERS.length + Number(match[2]) - 1;
          const rowId = String(change.rowId);

          const sectionIndex = updatedSections.findIndex((section) =>
            section.childrens.some(
              (item) => `child:${section.id}:${item.id}` === rowId,
            ),
          );
          if (sectionIndex === -1) return;

          const section = updatedSections[sectionIndex];
          const childIndex = section.childrens.findIndex(
            (item) => `child:${section.id}:${item.id}` === rowId,
          );
          if (childIndex === -1) return;

          const item = section.childrens[childIndex];
          const newValue = Number(change.newCell.value) || 0;

          if (item.values[valueIndex] === newValue) return;

          item.values[valueIndex] = newValue;

          setChangedRowsValues((previousRows) => {
            const existingIndex = previousRows.findIndex(
              (row) =>
                row.year === year &&
                row.report_id === section.report_id &&
                row.category_id === section.category_id &&
                row.metric_id === item.metric_id,
            );

            if (existingIndex !== -1) {
              return previousRows.map((row, index) =>
                index === existingIndex
                  ? {
                      ...row,
                      values: {
                        ...row.values,
                        [quarter]: newValue,
                      },
                    }
                  : row,
              );
            }

            return [
              ...previousRows,
              {
                report_id: section.report_id,
                year,
                category_id: section.category_id,
                metric_id: item.metric_id,
                values: { [quarter]: newValue },
              },
            ];
          });
        });

        return updatedSections;
      });
    },
    [years],
  );


  const handleSaveChanges = async () => {
    try {
      const response = await fetch("/api/viewprojects/reports", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(changedRowsValues),
      });

      if (!response.ok) {
        throw new Error(`Failed to save changes: ${response.status}`);
      }

      setChangedRowsValues([]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to save changes",
      );
    }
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
              Financial · Sales · Operational Performance
            </p>
          </div>

          <span className="rounded-md bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
            Currency: INR (₹)
          </span>

          <button
            type="button"
            className="rounded-md bg-blue-500 text-white px-3 py-2 cursor-pointer font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={changedRowsValues.length === 0}
            onClick={handleSaveChanges}
          >
            {/* {isSaving ? "Saving..." : "Save Changes"} */}
            Save Changes
          </button>
        </div>

        {/* REACT GRID */}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex min-h-[300px] items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

                  <p className="text-sm text-gray-500">Loading reports...</p>
                </div>
              </div>
            ) : error ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
                <p className="text-sm font-medium text-red-600">{error}</p>

                <button
                  onClick={() => window.location.reload()}
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                >
                  Retry
                </button>
              </div>
            ) : sections.length === 0 ? (
              // EMPTY DATA

              <div className="flex min-h-[300px] items-center justify-center">
                <p className="text-sm text-gray-500">No reports available.</p>
              </div>
            ) : (
              // REACT GRID

              <ReactGrid
                rows={rows}
                columns={columns}
                customCellTemplates={customCellTemplates}
                onCellsChanged={handleChanges}
                enableRangeSelection
                enableFillHandle
                stickyTopRows={1}
                stickyLeftColumns={1}
              />
            )}
          </div>
        </div>

        {/* DESCRIPTION */}

        <p className="text-xs text-slate-500">
          Click a year header to expand or collapse quarterly columns. Click a
          section header to show or hide its child rows. Annual values are
          automatically calculated and read-only.
        </p>

        <p className="mt-2 text-xs text-slate-500">
          <span style={{ color: "#eb9b94" }}>Colored numbers</span> indicate
          editable fields.
        </p>
      </div>
    </div>
  );
}
