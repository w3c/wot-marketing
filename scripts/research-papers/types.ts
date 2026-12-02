export interface ResearchPaperFetchOutput {
  title: string;
  type: string;
  publisher: string;
  authors: string[];
  /** Partial ISO date: 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD'. */
  date: string;
  link: string;
}

export type CrossrefDate = {
  'date-parts'?: number[][];
};
