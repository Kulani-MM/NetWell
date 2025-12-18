export type TransactionSource = 'STEPS' | 'CALORIES' | 'WEIGHT' | 'MANUAL';

export interface Transaction {
  id: string;
  user_id: string;
  debit_account_id: string;
  credit_account_id: string;
  amount: number;
  description: string;
  transaction_date: string;
  source: TransactionSource;
  steps_count?: number;
  calories?: number;
  weight_kg?: number;
}

export interface CreateTransactionInput {
  debit_account_id: string;
  credit_account_id: string;
  amount: number;
  description: string;
  source: TransactionSource;
  steps_count?: number;
  calories?: number;
  weight_kg?: number;
}
