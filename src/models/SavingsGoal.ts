export interface SavingsGoal {
  id: string;
  user_id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  deadline?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateSavingsGoalInput {
  name: string;
  target_amount: number;
  deadline?: string;
  image_url?: string;
}
