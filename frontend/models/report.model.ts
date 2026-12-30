export interface ReportModel {
  id: number;
  year: string;
  title: string;
  data: ReportSectionModel[];
}

export interface ReportSectionModel {
  id: string;
  title: string;
  childrens: ReportChildModel[];
}

export interface ReportChildModel {
  id: string;
  title: string;
  values: number[];
}