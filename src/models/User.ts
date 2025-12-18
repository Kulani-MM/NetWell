export interface User {
  id: string;
  email: string;
  name: string;
  current_weight: number;
  goal_weight: number;
  daily_step_goal: number;
  daily_calorie_budget: number;
  created_at: string;
}

export interface UserGoals {
  daily_step_goal: number;
  daily_calorie_budget: number;
  goal_weight: number;
}
