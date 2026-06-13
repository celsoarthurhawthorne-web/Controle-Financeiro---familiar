/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Transaction, CategoryBudget } from './types';

export const EARNING_CATEGORIES = [
  'Salário',
  'Investimentos',
  'Freelance',
  'Outros'
];

export const EXPENSE_CATEGORIES = [
  'Alimentação',
  'Moradia',
  'Transporte',
  'Lazer',
  'Saúde',
  'Educação',
  'Serviços',
  'Outros'
];

export const ACCOUNTS = [
  'Conta Corrente',
  'Cartão de Crédito',
  'Poupança / Reserva',
  'Dinheiro'
];

// Cor/Estilos para cada categoria
export const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string; accent: string }> = {
  // Ganhos
  'Salário': { bg: 'bg-emerald-50 text-emerald-700', text: 'text-emerald-700', border: 'border-emerald-200', accent: '#10b981' },
  'Investimentos': { bg: 'bg-teal-50 text-teal-700', text: 'text-teal-700', border: 'border-teal-200', accent: '#14b8a6' },
  'Freelance': { bg: 'bg-cyan-50 text-cyan-700', text: 'text-cyan-700', border: 'border-cyan-200', accent: '#06b6d4' },
  
  // Gastos
  'Alimentação': { bg: 'bg-amber-50 text-amber-700', text: 'text-amber-700', border: 'border-amber-200', accent: '#f59e0b' },
  'Moradia': { bg: 'bg-indigo-50 text-indigo-700', text: 'text-indigo-700', border: 'border-indigo-200', accent: '#6366f1' },
  'Transporte': { bg: 'bg-blue-50 text-blue-700', text: 'text-blue-700', border: 'border-blue-200', accent: '#3b82f6' },
  'Lazer': { bg: 'bg-rose-50 text-rose-700', text: 'text-rose-700', border: 'border-rose-200', accent: '#f43f5e' },
  'Saúde': { bg: 'bg-purple-50 text-purple-700', text: 'text-purple-700', border: 'border-purple-200', accent: '#a855f7' },
  'Educação': { bg: 'bg-violet-50 text-violet-700', text: 'text-violet-700', border: 'border-violet-200', accent: '#8b5cf6' },
  'Serviços': { bg: 'bg-orange-50 text-orange-700', text: 'text-orange-700', border: 'border-orange-200', accent: '#f97316' },
  'Outros': { bg: 'bg-slate-50 text-slate-700', text: 'text-slate-700', border: 'border-slate-200', accent: '#64748b' }
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'demo-1',
    description: 'Salário Mensal',
    amount: 5500.00,
    type: 'earning',
    category: 'Salário',
    date: '2026-06-01',
    account: 'Conta Corrente'
  },
  {
    id: 'demo-2',
    description: 'Projeto Integrador Extra',
    amount: 1200.00,
    type: 'earning',
    category: 'Freelance',
    date: '2026-06-10',
    account: 'Conta Corrente'
  },
  {
    id: 'demo-3',
    description: 'Supermercado Mensal',
    amount: 850.00,
    type: 'expense',
    category: 'Alimentação',
    date: '2026-06-02',
    account: 'Cartão de Crédito'
  },
  {
    id: 'demo-4',
    description: 'Rendimento Poupança',
    amount: 45.50,
    type: 'earning',
    category: 'Investimentos',
    date: '2026-06-05',
    account: 'Poupança / Reserva'
  },
  {
    id: 'demo-5',
    description: 'Aluguel Apto',
    amount: 1500.00,
    type: 'expense',
    category: 'Moradia',
    date: '2026-06-05',
    account: 'Conta Corrente'
  },
  {
    id: 'demo-6',
    description: 'Conta de Luz',
    amount: 180.40,
    type: 'expense',
    category: 'Serviços',
    date: '2026-06-07',
    account: 'Conta Corrente'
  },
  {
    id: 'demo-7',
    description: 'Cinema e Jantar fim de semana',
    amount: 120.00,
    type: 'expense',
    category: 'Lazer',
    date: '2026-06-07',
    account: 'Cartão de Crédito'
  },
  {
    id: 'demo-8',
    description: 'Abastecimento Carro',
    amount: 150.00,
    type: 'expense',
    category: 'Transporte',
    date: '2026-06-08',
    account: 'Dinheiro'
  }
];

export const INITIAL_BUDGETS: CategoryBudget[] = [
  { category: 'Alimentação', limit: 1200 },
  { category: 'Moradia', limit: 1600 },
  { category: 'Transporte', limit: 400 },
  { category: 'Lazer', limit: 500 },
  { category: 'Saúde', limit: 300 },
  { category: 'Serviços', limit: 600 }
];
