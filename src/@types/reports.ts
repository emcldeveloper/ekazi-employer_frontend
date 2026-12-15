export interface TrendPoint {
  month: string | null;
  total: string;
}

export interface Trends {
  jobs_posted: TrendPoint[];
  applications: TrendPoint[];
  new_applicants: TrendPoint[];
}

export interface TrendsResponse {
  success: boolean;
  message: string;
  data: Trends;
}
