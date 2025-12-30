import { TemptationPreset } from '../models/Temptation';

export const TEMPTATION_PRESETS: TemptationPreset[] = [
  {
    type: 'COFFEE',
    name: 'Coffee',
    defaultAmount: 65,
    defaultCalories: 300,
    icon: '☕',
  },
  {
    type: 'TAKEOUT',
    name: 'Takeout',
    defaultAmount: 180,
    defaultCalories: 800,
    icon: '🍔',
  },
  {
    type: 'FAST_FOOD',
    name: 'Fast Food',
    defaultAmount: 85,
    defaultCalories: 650,
    icon: '🍟',
  },
  {
    type: 'SNACK',
    name: 'Snack',
    defaultAmount: 30,
    defaultCalories: 250,
    icon: '🍪',
  },
  {
    type: 'DESSERT',
    name: 'Dessert',
    defaultAmount: 45,
    defaultCalories: 400,
    icon: '🍦',
  },
  {
    type: 'ALCOHOL',
    name: 'Alcohol',
    defaultAmount: 120,
    defaultCalories: 500,
    icon: '🍺',
  },
];

export const getTemptationPreset = (type: string) => {
  return TEMPTATION_PRESETS.find(preset => preset.type === type);
};
