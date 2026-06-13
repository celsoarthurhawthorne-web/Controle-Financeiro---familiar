/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AlertTriangle, Edit2, PiggyBank, Sparkles, Check } from 'lucide-react';
import { CategoryBudget, Transaction } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface BudgetTargetsProps {
  budgets: CategoryBudget[];
  transactions: Transaction[];
  onUpdateBudget: (category: string, newLimit: number) => void;
}

export default function BudgetTargets({ budgets, transactions, onUpdateBudget }: BudgetTargetsProps) {
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editLimit, setEditLimit] = useState('');

  // Calcula quanto foi gasto em cada categoria no mês atual
  const getCategoryExpenses = (category: string) => {
    return transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const formatValue = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(val);
  };

  const handleEdit = (category: string, currentLimit: number) => {
    setEditingCategory(category);
    setEditLimit(String(currentLimit));
  };

  const handleSave = (category: string) => {
    const val = parseFloat(editLimit.replace(',', '.'));
    if (!isNaN(val) && val >= 0) {
      onUpdateBudget(category, val);
    }
    setEditingCategory(null);
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
          Metas por Categoria
        </h2>
        <span className="text-xs bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1">
          <PiggyBank className="w-3 h-3" />
          Orçamento Mensal
        </span>
      </div>

      <div className="space-y-5">
        {budgets.map(budget => {
          const spent = getCategoryExpenses(budget.category);
          const percent = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
          
          // Cores baseadas no progresso
          let progressBg = 'bg-emerald-500 shadow-emerald-100';
          let textColor = 'text-emerald-700';
          let trackColor = 'bg-emerald-100/40';
          
          if (percent >= 100) {
            progressBg = 'bg-rose-500 shadow-rose-100 animate-pulse';
            textColor = 'text-rose-600 font-semibold';
            trackColor = 'bg-rose-100/40';
          } else if (percent >= 80) {
            progressBg = 'bg-amber-500 shadow-amber-100';
            textColor = 'text-amber-600 font-semibold';
            trackColor = 'bg-amber-100/40';
          } else if (percent >= 50) {
            progressBg = 'bg-indigo-500 shadow-indigo-100';
            textColor = 'text-slate-600';
            trackColor = 'bg-indigo-100/40';
          }

          const catColor = CATEGORY_COLORS[budget.category] || CATEGORY_COLORS['Outros'];

          return (
            <div key={budget.category} className="border-b border-slate-50 pb-4 last:border-0 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${catColor.bg}`}>
                    {budget.category}
                  </span>
                  {percent >= 100 && (
                    <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-md flex items-center gap-0.5 border border-rose-100 font-semibold">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      Limite Excedido!
                    </span>
                  )}
                  {percent >= 80 && percent < 100 && (
                    <span className="text-[10px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-md flex items-center gap-0.5 border border-amber-100 font-semibold">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      No limite
                    </span>
                  )}
                </div>

                {editingCategory === budget.category ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={editLimit}
                      onChange={e => setEditLimit(e.target.value)}
                      className="w-16 px-1.5 py-0.5 text-xs text-right border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-slate-400 font-medium bg-slate-50"
                      autoFocus
                    />
                    <button
                      onClick={() => handleSave(budget.category)}
                      className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-400 font-medium">Limite:</span>
                    <span className="text-xs font-semibold text-slate-700">
                      {formatValue(budget.limit)}
                    </span>
                    <button
                      onClick={() => handleEdit(budget.category, budget.limit)}
                      className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-md transition-colors"
                      title="Editar Meta"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              {/* Barra de Progresso */}
              <div className="relative w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`absolute top-0 left-0 h-full rounded-full transition-all duration-500 ease-out ${progressBg}`}
                  style={{ width: `${Math.min(percent, 100)}%` }}
                ></div>
              </div>

              {/* Legenda de Valores */}
              <div className="flex items-center justify-between mt-1.5 text-xs">
                <span className="text-slate-500">
                  Gasto: <span className="font-semibold text-slate-700">{formatValue(spent)}</span>
                </span>
                <span className={textColor}>
                  {percent.toFixed(0)}% utilizado
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
