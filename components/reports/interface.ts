import { Cell } from "@silevis/reactgrid";

export type Year = 2025 | 2026 | 2027;
export type SectionId = "financial" | "sales" | "operational";

export interface YearCell extends Cell {
  type: "yearToggle";
  text: string;
  year: Year;
  expanded: boolean;
}

export interface SectionCell extends Cell {
  type: "sectionToggle";
  text: string;
  sectionId: SectionId;
  expanded: boolean;
}

export interface ReportItem {
  id: string;
  title: string;
  values: number[];
}

export interface ReportSection {
  id: SectionId;
  title: string;
  items: ReportItem[];
}


