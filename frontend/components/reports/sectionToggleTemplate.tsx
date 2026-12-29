import {
  type CellTemplate,
  type Compatible,
  type Uncertain,
  type UncertainCompatible,
} from "@silevis/reactgrid";

import {
  SectionCell,
  SectionId,
  Year,
  YearCell,
} from "@/components/reports/interface";

// --------------------------------------------------
// CUSTOM YEAR HEADER TEMPLATE
// --------------------------------------------------
interface YearToggleProps {
  cell: Compatible<YearCell>;
  toggleYear: (year: Year) => void;
}

const YearToggleCell = ({ cell, toggleYear }: YearToggleProps) => {
  return (
    <button
      type="button"
      className="flex h-full w-full items-center justify-center gap-2 font-bold text-slate-800 hover:bg-blue-50"
      onClick={(e) => {
        e.stopPropagation();
        toggleYear(cell.year);
      }}
    >
      <span>{cell.expanded ? "▼" : "▶"}</span>
      {cell.text}
    </button>
  );
};

export const YearToggleCellTemplate = (
  toggleYear: (year: Year) => void,
): CellTemplate<YearCell> => ({
  getCompatibleCell: (cell: Uncertain<YearCell>) => ({
    ...cell,
    year: cell.year as Year,
    expanded: cell.expanded ?? false,
    text: cell.text ?? "",
    value: 0,
  }),

  update: (
    cell: Compatible<YearCell>,
    cellToMerge: UncertainCompatible<YearCell>,
  ) => ({
    ...cell,
    ...cellToMerge,
    text: cellToMerge.text ?? cell.text ?? "",
    value: 0,
  }),

  render: (cell: Compatible<YearCell>) => (
    <YearToggleCell cell={cell} toggleYear={toggleYear} />
  ),
});
// --------------------------------------------------
// CUSTOM SECTION HEADER TEMPLATE
// --------------------------------------------------
interface SectionToggleProps {
  cell: Compatible<SectionCell>;
  toggleSection: (sectionId: SectionId) => void;
}

const SectionToggleCell = ({ cell, toggleSection }: SectionToggleProps) => {
  return (
    <button
      type="button"
      className="flex h-full w-full items-center gap-2 px-2 text-left font-bold text-slate-800 hover:bg-blue-50"
      onClick={(e) => {
        e.stopPropagation();
        toggleSection(cell.sectionId);
      }}
    >
      <span>{cell.expanded ? "▼" : "▶"}</span>
      {cell.text}
    </button>
  );
};

export const SectionToggleCellTemplate = (
  toggleSection: (sectionId: SectionId) => void,
) => ({
  getCompatibleCell: (cell: Uncertain<SectionCell>) => ({
    ...cell,
    text: cell.text ?? "",
    value: 0,
  }),
  update: (cell: Compatible<SectionCell>) => ({
    ...cell,
  }),
  render: (cell: Compatible<SectionCell>) => (
    <SectionToggleCell cell={cell} toggleSection={toggleSection} />
  ),
});
