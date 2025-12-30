export type TemptationType =
  | 'COFFEE'
  | 'TAKEOUT'
  | 'SNACK'
  | 'FAST_FOOD'
  | 'ALCOHOL'
  | 'DESSERT'
  | 'CUSTOM';

export interface Temptation {
  id: string;
  user_id: string;
  type: TemptationType;
  name: string;
  amount: number;
  calories?: number;
  avoided_at: string;
  notes?: string;
}

export interface TemptationPreset {
  type: TemptationType;
  name: string;
  defaultAmount: number;
  defaultCalories: number;
  icon: string;
}

export interface CreateTemptationInput {
  type: TemptationType;
  name: string;
  amount: number;
  calories?: number;
  notes?: string;
}
