import { z } from "zod";

export const ReportSchema = z.object({
  id: z.string(),
  title: z.string(),
  values: z.array(z.number()).optional(),
  childrens: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      values: z.array(z.number()).optional(),
      childrens: z.array(
        z.object({
          id: z.string(),
          title: z.string(),
          values: z.array(z.number()).optional(),
        }),
      ),
    }),
  ),
});

export const YearlyReportSchema = z.record(z.string(), z.array(ReportSchema));

export type ReportSchemaType = z.infer<typeof ReportSchema>;
export type YearlyReportSchemaType = z.infer<typeof YearlyReportSchema>;
