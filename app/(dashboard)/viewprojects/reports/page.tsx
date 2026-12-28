"use client";

import { useCallback, useMemo, useState } from "react";
import {
  ReactGrid,
  type Column,
  type Row,
  type CellChange,
} from "@silevis/reactgrid";

import "@silevis/reactgrid/styles.css";

import INITIAL_SECTIONS from "@/components/reports/report.json";
import type { Year, SectionId } from "@/components/reports/interface";

import {
  SectionToggleCellTemplate,
  YearToggleCellTemplate,
} from "@/components/reports/sectionToggleTemplate";

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const YEARS: Year[] = Object.keys(INITIAL_SECTIONS).map(
  (year) => Number(year) as Year,
);

const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];

interface ReportChild {
  id: string;
  title: string;
  values: number[];
}

interface ReportSectionData {
  id: SectionId;
  title: string;
  childrens: ReportChild[];
}

// --------------------------------------------------
// INITIAL DATA MERGING
// --------------------------------------------------

function getInitialSections(): ReportSectionData[] {
  const merged = new Map<SectionId, ReportSectionData>();

  YEARS.forEach((year) => {
    const yearSections =
      INITIAL_SECTIONS[String(year) as keyof typeof INITIAL_SECTIONS];

    yearSections.forEach((section) => {
      const sectionId = section.id as SectionId;

      if (!merged.has(sectionId)) {
        merged.set(sectionId, {
          id: sectionId,
          title: section.title,
          childrens: section.childrens.map((item) => ({
            id: item.id,
            title: item.title,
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
            ...QUARTERS.map((_, index) => item.values[index] ?? 0),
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
  // EXPANDED YEARS

  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>(
    () => Object.fromEntries(YEARS.map((year) => [year, true])),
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

  const [sections, setSections] = useState(getInitialSections);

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

      ...YEARS.flatMap((year) =>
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
    [expandedYears],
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

        ...YEARS.flatMap((year) => {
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
      const isExpanded = !!expandedSections[section.id as SectionId];

      // PARENT VALUES

      const parentValueCells: Row["cells"] = YEARS.flatMap(
        (year, yearIndex) => {
          const startIndex = yearIndex * QUARTERS.length;

          const values = QUARTERS.map((_, quarterIndex) =>
            section.childrens.reduce(
              (total: number, item: { values: number[] }) =>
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
        const valueCells: Row["cells"] = YEARS.flatMap((year, yearIndex) => {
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
  }, [sections, expandedYears, expandedSections]);

  // --------------------------------------------------
  // UPDATE QUARTERLY VALUES
  // --------------------------------------------------

  const handleChanges = useCallback((changes: CellChange[]) => {
    setSections((prev) => {
      const updated = [...prev];

      changes.forEach((change) => {
        if (change.newCell.type !== "number") return;

        const match = String(change.columnId).match(/^(\d{4})-Q([1-4])$/);

        if (!match) return;

        const year = Number(match[1]) as Year;
        const yearIndex = YEARS.indexOf(year);

        if (yearIndex === -1) return;

        const valueIndex = yearIndex * QUARTERS.length + Number(match[2]) - 1;

        const rowId = String(change.rowId);

        const sectionIndex = updated.findIndex((section) =>
          section.childrens.some(
            (item: { id: string }) =>
              `child:${section.id}:${item.id}` === rowId,
          ),
        );

        if (sectionIndex === -1) return;

        const section = updated[sectionIndex];

        const childIndex = section.childrens.findIndex(
          (item: { id: string }) => `child:${section.id}:${item.id}` === rowId,
        );

        const childrens = [...section.childrens];

        const item = childrens[childIndex];
        const values = [...item.values];

        values[valueIndex] = Number(change.newCell.value) || 0;

        childrens[childIndex] = {
          ...item,
          values,
        };

        updated[sectionIndex] = {
          ...section,
          childrens,
        };
      });

      return updated;
    });
  }, []);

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
        </div>

        {/* REACT GRID */}

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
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
