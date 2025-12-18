export interface DailyLog {
  id: string;
  user_id: string;
  date: string;
  steps: number;
  calories_consumed: number;
  weight_kg?: number;
  net_points: number;
  streak_count: number;
  created_at: string;
  updated_at: string;
}

export interface CreateDailyLogInput {
  date: string;
  steps?: number;
  calories_consumed?: number;
  weight_kg?: number;
}

export interface DailyStats {
  steps: number;
  stepsGoal: number;
  stepsProgress: number;
  calories: number;
  caloriesGoal: number;
  caloriesProgress: number;
  netPoints: number;
  streakCount: number;
}
