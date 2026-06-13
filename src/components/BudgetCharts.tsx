/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CreditCard, TrendingUp, TrendingDown, PieChart as PieIcon, BarChart2 } from 'lucide-react';
import { Transaction } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface BudgetChartsProps {
  transactions: Transaction[];
}

export default function BudgetCharts({ transactions }: BudgetChartsProps) {
  const [activeTab, setActiveTab] = useState<'breakdown' | 'ratio'>('breakdown');

  // Filtra as receitas e as despesas
  const totalEarnings = transactions
    .filter(t => t.type === 'earning')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Calcula quanto foi gasto por cada categoria
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  // Ordena categorias pelo valor gasto (decrescente)
  const sortedCategories = Object.entries(expensesByCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);

  const formatValue = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(val);
  };

  // Cores do gráfico de barras/comparativo
  const expensePercentageOfEarnings = totalEarnings > 0 
    ? Math.min((totalExpenses / totalEarnings) * 100, 100) 
    : 100;

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col h-full">
      {/* Abas e Título */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
        <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <BarChart2 className="w-4 h-4 text-blue-500" />
          Análise de Distribuição
        </h2>

        <div className="flex gap-1 p-0.5 bg-slate-100 rounded-xl text-xs">
          <button
            onClick={() => setActiveTab('breakdown')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'breakdown'
                ? 'bg-white text-slate-800 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Categorias
          </button>
          <button
            onClick={() => setActiveTab('ratio')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'ratio'
                ? 'bg-white text-slate-800 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Proporções
          </button>
        </div>
      </div>

      {activeTab === 'breakdown' ? (
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              Participação de Gastos (%)
            </h3>

            {sortedCategories.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                Nenhum gasto cadastrado para exibir no gráfico.
              </div>
            ) : (
              <div className="space-y-4">
                {sortedCategories.map(({ category, amount, percentage }) => {
                  const catColors = CATEGORY_COLORS[category] || CATEGORY_COLORS['Outros'];
                  
                  return (
                    <div key={category}>
                      {/* Título e Valor da Categoria */}
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-700 flex items-center gap-1.5">
                          <span 
                            className="w-2.5 h-2.5 rounded-full inline-block" 
                            style={{ backgroundColor: catColors.accent }}
                          ></span>
                          {category}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {formatValue(amount)} <span className="text-slate-400 font-normal pl-0.5">({percentage.toFixed(0)}%)</span>
                        </span>
                      </div>

                      {/* Barra de Progresso Customizada */}
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: catColors.accent
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Rodapé / Meta de Gastos Geral */}
          {totalEarnings > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-50 text-xs flex justify-between items-center bg-slate-50/50 p-3 rounded-2xl">
              <span className="text-slate-500 font-medium">Porcentagem de ganhos gasta:</span>
              <span className={`font-semibold ${totalExpenses > totalEarnings ? 'text-rose-600' : 'text-indigo-600'}`}>
                {((totalExpenses / totalEarnings) * 100).toFixed(1)}% de R$ {totalEarnings.toFixed(0)}
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          {/* Gráfico de Proporção (Earning vs Expense visual cards) */}
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
            Comparativo de Fluxo Líquido
          </h3>

          <div className="space-y-6">
            {/* Barra Horizontal Empilhada */}
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span>Relação Total de Recursos</span>
                <span>Proporção de uso</span>
              </div>
              <div className="w-full h-6 bg-slate-100 rounded-xl overflow-hidden flex">
                {totalEarnings === 0 && totalExpenses === 0 ? (
                  <div className="w-full bg-slate-100 h-full"></div>
                ) : (
                  <>
                    <div 
                      className="h-full bg-emerald-500 text-[10px] text-white font-bold flex items-center justify-center transition-all duration-500"
                      style={{ 
                        width: `${totalEarnings > 0 ? (totalEarnings / (totalEarnings + totalExpenses)) * 100 : 0}%` 
                      }}
                      title="Entradas"
                    >
                      {totalEarnings > 0 && `${((totalEarnings / (totalEarnings + totalExpenses)) * 100).toFixed(0)}%`}
                    </div>
                    <div 
                      className="h-full bg-rose-500 text-[10px] text-white font-bold flex items-center justify-center transition-all duration-500"
                      style={{ 
                        width: `${totalExpenses > 0 ? (totalExpenses / (totalEarnings + totalExpenses)) * 100 : 0}%` 
                      }}
                      title="Saídas"
                    >
                      {totalExpenses > 0 && `${((totalExpenses / (totalEarnings + totalExpenses)) * 100).toFixed(0)}%`}
                    </div>
                  </>
                )}
              </div>
              <div className="flex justify-between items-center mt-2.5 text-xs">
                <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Ganhos ({formatValue(totalEarnings)})
                </span>
                <span className="flex items-center gap-1 text-rose-500 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  Gastos ({formatValue(totalExpenses)})
                </span>
              </div>
            </div>

            {/* Alerta de Despesa sobre Ganhos */}
            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4">
              <p className="text-xs font-semibold text-slate-700 mb-1.5">Eficiência Orçamentária</p>
              <div className="relative w-full h-2 bg-slate-200 rounded-full mb-3">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    expensePercentageOfEarnings >= 90 ? 'bg-rose-500' : expensePercentageOfEarnings >= 70 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${expensePercentageOfEarnings}%` }}
                ></div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Você consome <strong className="text-slate-700">{expensePercentageOfEarnings.toFixed(1)}%</strong> do total obtido em receitas para custear suas despesas familiares normais. 
                {expensePercentageOfEarnings >= 90 
                  ? ' Atenção! Sua margem de segurança financeira está extremamente baixa. Tente renegociar despesas ou cortar gastos de lazer.'
                  : expensePercentageOfEarnings >= 70 
                    ? ' Sua margem de segurança é estável, mas requer atenção a novos gastos supérfluos.'
                    : ' Excelente! Seu custo de vida consome uma parcela saudável de suas receitas, ideal para poupar e investir.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
