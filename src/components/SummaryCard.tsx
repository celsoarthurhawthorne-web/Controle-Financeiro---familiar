/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';

interface SummaryCardProps {
  earnings: number;
  expenses: number;
}

export default function SummaryCard({ earnings, expenses }: SummaryCardProps) {
  const balance = earnings - expenses;
  const savingsRate = earnings > 0 ? ((balance / earnings) * 100) : 0;
  
  // Formata valores para Moeda Corrente (BRL - R$)
  const formatValue = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {/* CARD: Ganhos / Receitas */}
      <div 
        id="card-receitas"
        className="relative overflow-hidden bg-emerald-50/70 border border-emerald-100 rounded-2xl p-5 shadow-xs transition-transform duration-200 hover:scale-101"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-emerald-800">Total de Receitas</span>
          <div className="w-9 h-9 flex items-center justify-center bg-emerald-100 text-emerald-600 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl font-semibold text-emerald-950 tracking-tight">
          {formatValue(earnings)}
        </div>
        <p className="text-xs text-emerald-600 mt-1 font-medium">Lançamentos de ganhos</p>
        <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-emerald-100/30 rounded-full blur-xl"></div>
      </div>

      {/* CARD: Gastos / Despesas */}
      <div 
        id="card-despesas"
        className="relative overflow-hidden bg-rose-50/70 border border-rose-100 rounded-2xl p-5 shadow-xs transition-transform duration-200 hover:scale-101"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-rose-800">Total de Despesas</span>
          <div className="w-9 h-9 flex items-center justify-center bg-rose-100 text-rose-600 rounded-xl">
            <TrendingDown className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl font-semibold text-rose-950 tracking-tight">
          {formatValue(expenses)}
        </div>
        <p className="text-xs text-rose-600 mt-1 font-medium">Saídas e contas do mês</p>
        <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-rose-100/30 rounded-full blur-xl"></div>
      </div>

      {/* CARD: Saldo Líquido */}
      <div 
        id="card-saldo"
        className={`relative overflow-hidden border rounded-2xl p-5 shadow-xs transition-transform duration-200 hover:scale-101 ${
          balance >= 0 
            ? 'bg-blue-50/70 border-blue-100 text-blue-950' 
            : 'bg-amber-50/70 border-amber-100 text-amber-950'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className={`text-sm font-medium ${balance >= 0 ? 'text-blue-800' : 'text-amber-800'}`}>
            Saldo Atual
          </span>
          <div className={`w-9 h-9 flex items-center justify-center rounded-xl ${
            balance >= 0 ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
          }`}>
            <Wallet className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl font-semibold tracking-tight">
          {formatValue(balance)}
        </div>
        <p className={`text-xs mt-1 font-medium ${balance >= 0 ? 'text-blue-600' : 'text-amber-600'}`}>
          {balance >= 0 ? 'Orçamento no azul' : 'Atenção, saldo negativo!'}
        </p>
        <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-blue-100/20 rounded-full blur-xl"></div>
      </div>

      {/* CARD: Taxa de Poupança */}
      <div 
        id="card-poupanca"
        className="relative overflow-hidden bg-violet-50/70 border border-violet-100 rounded-2xl p-5 shadow-xs transition-transform duration-200 hover:scale-101"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-violet-800">Margem Economizada</span>
          <div className="w-9 h-9 flex items-center justify-center bg-violet-100 text-violet-600 rounded-xl">
            <PiggyBank className="w-5 h-5" />
          </div>
        </div>
        <div className="text-2xl font-semibold text-violet-950 tracking-tight">
          {savingsRate > 0 ? `${savingsRate.toFixed(1)}%` : '0%'}
        </div>
        <p className="text-xs text-violet-600 mt-1 font-medium">
          {savingsRate >= 30 ? 'Excelente economia!' : savingsRate > 0 ? 'Bom caminho, continue poupando!' : 'Hora de cortar gastos'}
        </p>
        <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-violet-100/30 rounded-full blur-xl"></div>
      </div>
    </div>
  );
}
