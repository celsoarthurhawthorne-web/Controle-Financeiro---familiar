/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PiggyBank, Sparkles, TrendingUp, HelpCircle, Save } from 'lucide-react';

import { Transaction, CategoryBudget } from './types';
import { INITIAL_TRANSACTIONS, INITIAL_BUDGETS } from './constants';

import SummaryCard from './components/SummaryCard';
import BudgetForm from './components/BudgetForm';
import BudgetTargets from './components/BudgetTargets';
import BudgetCharts from './components/BudgetCharts';
import TransactionList from './components/TransactionList';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<CategoryBudget[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carrega os dados do localStorage inicializando com dados demo se vazios
  useEffect(() => {
    try {
      let storedTransactions: string | null = null;
      try {
        storedTransactions = localStorage.getItem('family_budget_transactions');
      } catch (e) {
        console.warn('localStorage is blocked or unavailable:', e);
      }

      if (storedTransactions) {
        setTransactions(JSON.parse(storedTransactions));
      } else {
        setTransactions(INITIAL_TRANSACTIONS);
        try {
          localStorage.setItem('family_budget_transactions', JSON.stringify(INITIAL_TRANSACTIONS));
        } catch (e) {}
      }

      let storedBudgets: string | null = null;
      try {
        storedBudgets = localStorage.getItem('family_budget_category_budgets');
      } catch (e) {
        console.warn('localStorage is blocked or unavailable:', e);
      }

      if (storedBudgets) {
        setBudgets(JSON.parse(storedBudgets));
      } else {
        setBudgets(INITIAL_BUDGETS);
        try {
          localStorage.setItem('family_budget_category_budgets', JSON.stringify(INITIAL_BUDGETS));
        } catch (e) {}
      }
    } catch (e) {
      console.error('Falha ao ler os dados do localStorage', e);
      setTransactions(INITIAL_TRANSACTIONS);
      setBudgets(INITIAL_BUDGETS);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Salva transações sempre que atualizadas
  const saveTransactions = (updated: Transaction[]) => {
    setTransactions(updated);
    try {
      localStorage.setItem('family_budget_transactions', JSON.stringify(updated));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
  };

  // Salva metas sempre que atualizadas
  const saveBudgets = (updated: CategoryBudget[]) => {
    setBudgets(updated);
    try {
      localStorage.setItem('family_budget_category_budgets', JSON.stringify(updated));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
  };

  // Adicionar Lançamento
  const handleAddTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const tx: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    const updated = [tx, ...transactions];
    saveTransactions(updated);
  };

  // Deletar Lançamento
  const handleDeleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    saveTransactions(updated);
  };

  // Atualizar Meta da categoria
  const handleUpdateBudget = (category: string, newLimit: number) => {
    const updated = budgets.map(b => b.category === category ? { ...b, limit: newLimit } : b);
    saveBudgets(updated);
  };

  // Importar lançamentos
  const handleImportTransactions = (imported: Transaction[]) => {
    const updated = [...imported, ...transactions];
    saveTransactions(updated);
  };

  // Limpar todos os lançamentos (Reset)
  const handleClearAll = () => {
    saveTransactions([]);
  };

  // Cálculo de Resumos Financeiros gerais
  const totalEarnings = transactions
    .filter(t => t.type === 'earning')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm font-medium text-slate-500">Iniciando painel financeiro...</p>
        </div>
      </div>
    );
  }

  return (
    <div id="family-budget-app" className="min-h-screen bg-slate-50/50 pb-12 antialiased">
      {/* HEADER / BANNER SUPERIOR */}
      <header className="bg-white border-b border-slate-100 py-6 mb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Logo & Título */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-150 text-white">
                <PiggyBank className="w-6 h-6 stroke-[1.75]" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight font-heading">
                  Orçamento Familiar
                </h1>
                <p className="text-xs text-slate-500 font-medium">Controle de receitas, despesas e metas de poupança</p>
              </div>
            </div>

            {/* Dica do dia baseada em conquistas financeiras */}
            <div className="hidden lg:flex items-center gap-2.5 bg-amber-50/80 border border-amber-150 px-4 py-2.5 rounded-2xl text-xs max-w-sm">
              <Sparkles className="w-4.5 h-4.5 text-amber-500 shrink-0" />
              <p className="text-amber-800 font-medium">
                {totalEarnings > totalExpenses 
                  ? "Sua receita está cobrindo os gastos! Que tal aplicar o saldo livre em poupança?"
                  : "Atenção: seus gastos superaram as receitas. Tente definir metas restritas."}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* PAINEL PRINCIPAL */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CARDS COM MÉTRICAS CHAVE */}
        <SummaryCard earnings={totalEarnings} expenses={totalExpenses} />

        {/* GRADE DE RECURSOS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* COLUNA ESQUERDA: Form e Metas */}
          <div className="space-y-6">
            <BudgetForm onAddTransaction={handleAddTransaction} />
            <BudgetTargets 
              budgets={budgets} 
              transactions={transactions} 
              onUpdateBudget={handleUpdateBudget} 
            />
          </div>

          {/* COLUNA CENTRAL & DIREITA: Análise Visual e Grade de Atividades */}
          <div className="lg:col-span-2 space-y-6 flex flex-col justify-between h-full">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              <BudgetCharts transactions={transactions} />
            </div>
            
            <div className="flex-1">
              <TransactionList 
                transactions={transactions} 
                onDeleteTransaction={handleDeleteTransaction}
                onImportTransactions={handleImportTransactions}
                onClearAll={handleClearAll}
              />
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="mt-12 text-center text-xs text-slate-400">
        <p>© 2026 Orçamento Familiar de Bolso. Seus dados estão salvos de forma 100% privada em seu navegador.</p>
      </footer>
    </div>
  );
}

