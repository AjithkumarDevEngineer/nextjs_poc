export interface Report {
  id: string;
  title: string;
  childrens: ReportChild[];
}

export interface ReportChild {
  id: string;
  title: string;
  values: number[];
}

export type YearlyReports = Record<string, Report[]>;