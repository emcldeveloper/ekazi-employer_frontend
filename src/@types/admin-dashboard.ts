export type ProfileCompletionRange =
  | "0-20"
  | "21-40"
  | "41-60"
  | "61-80"
  | "81-99";

export type JobseekerProfile = {
  complete: number;
  count: number;
  month_number: number;
  period: string;
  uncomplete: number;
  ranges: Record<ProfileCompletionRange, number>;
};

export type JobsByMonth = {
  period: string;
  count: string;
};

export type JobsByStage = {
  stage_id: number;
  stage_name: string;
  count: string;
};

export type UserDistribution = {
  name: string;
  value: number;
};
