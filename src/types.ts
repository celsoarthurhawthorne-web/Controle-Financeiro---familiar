/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TransactionType = 'earning' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // YYYY-MM-DD
  account: string;
}

export interface CategoryBudget {
  category: string;
  limit: number;
}

export interface AccountSummary {
  name: string;
  balance: number;
}
