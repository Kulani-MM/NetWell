export type AccountType = 'ASSET' | 'SAVINGS' | 'REWARD' | 'PENALTY';

export interface Account {
  id: string;
  user_id: string;
  name: string;
  account_type: AccountType;
  balance: number;
  created_at: string;
}

export const DEFAULT_ACCOUNTS: Omit<Account, 'id' | 'user_id' | 'created_at'>[] = [
  {
    name: 'Daily Allowance',
    account_type: 'ASSET',
    balance: 30000.00,
  },
  {
    name: 'Furniture Fund',
    account_type: 'SAVINGS',
    balance: 0.00,
  },
  {
    name: 'Steps Rewards',
    account_type: 'REWARD',
    balance: 0.00,
  },
  {
    name: 'Penalty Jar',
    account_type: 'PENALTY',
    balance: 0.00,
  },
];
