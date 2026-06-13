/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, Search, Filter, Calendar, TrendingUp, TrendingDown, 
  CreditCard, Download, Upload, AlertCircle, RefreshCw 
} from 'lucide-react';
import { Transaction, TransactionType } from '../types';
import { CATEGORY_COLORS, ACCOUNTS, EARNING_CATEGORIES, EXPENSE_CATEGORIES } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  onImportTransactions: (imported: Transaction[]) => void;
  onClearAll: () => void;
}

export default function TransactionList({ 
  transactions, 
  onDeleteTransaction, 
  onImportTransactions, 
  onClearAll 
}: TransactionListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterAccount, setFilterAccount] = useState('all');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'>('date-desc');
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  // Combina categorias para o filtro
  const allCategories = ['all', ...EARNING_CATEGORIES, ...EXPENSE_CATEGORIES];

  // Filtra e classifica as transações
  const filteredTransactions = transactions
    .filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || t.type === filterType;
      const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
      const matchesAccount = filterAccount === 'all' || t.account === filterAccount;
      return matchesSearch && matchesType && matchesCategory && matchesAccount;
    })
    .sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortBy === 'date-asc') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === 'amount-desc') {
        return b.amount - a.amount;
      }
      if (sortBy === 'amount-asc') {
        return a.amount - b.amount;
      }
      return 0;
    });

  const formatValue = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(val);
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr || typeof dateStr !== 'string') return '';
    const parts = dateStr.split('-');
    if (parts.length < 3) return dateStr;
    const [year, month, day] = parts;
    return `${day}/${month}/${year}`;
  };

  // Exportar dados como JSON
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(transactions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "orcamento_familiar.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Importar dados via Upload
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed)) {
            // Valida estrutura básica
            const isValid = parsed.every(item => 
              typeof item.description === 'string' &&
              typeof item.amount === 'number' &&
              (item.type === 'earning' || item.type === 'expense')
            );
            if (isValid) {
              onImportTransactions(parsed);
              alert('Dados importados com sucesso!');
            } else {
              alert('O arquivo JSON não é compatível.');
            }
          }
        } catch (error) {
          alert('Erro ao decodificar o arquivo.');
        }
      };
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col h-full">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            Extrato de Atividades
          </h2>
          <p className="text-xs text-slate-400 mt-1">Exibindo {filteredTransactions.length} lançamentos encontrados</p>
        </div>

        {/* Ferramentas: Exportar, Importar, Limpar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Importar */}
          <label className="flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 px-3 py-2 rounded-xl cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5" />
            Importar
            <input 
              type="file" 
              accept=".json" 
              onChange={handleImport} 
              className="hidden" 
            />
          </label>

          {/* Exportar */}
          <button
            onClick={handleExport}
            className="flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100 px-3 py-2 rounded-xl transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar
          </button>

          {/* Limpar Tudo */}
          {showConfirmClear ? (
            <div className="flex items-center gap-1.5 animation-fade-in">
              <button
                onClick={() => {
                  onClearAll();
                  setShowConfirmClear(false);
                }}
                className="text-[10px] font-bold text-white bg-rose-500 px-2 py-1.5 rounded-lg hover:bg-rose-600 transition-colors"
              >
                Sim, Limpar!
              </button>
              <button
                onClick={() => setShowConfirmClear(false)}
                className="text-[10px] font-medium text-slate-600 bg-slate-100 px-2 py-1.5 rounded-lg hover:bg-slate-200"
              >
                Não
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowConfirmClear(true)}
              className="text-xs text-rose-600 hover:bg-rose-50/70 border border-transparent hover:border-rose-100 px-2.5 py-1.5 rounded-xl transition-all"
              title="Limpar todos os lançamentos"
            >
              Resetar Tudo
            </button>
          )}
        </div>
      </div>

      {/* Barra de Filtros */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-6">
        {/* Campo Pesquisa */}
        <div className="relative">
          <input
            type="text"
            placeholder="Pesquisar entrada..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-5/70 border border-slate-200 focus:border-slate-300 rounded-xl text-xs focus:outline-none focus:bg-white transition-all text-slate-700"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>

        {/* Filtro: Tipo */}
        <div className="relative">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="w-full px-3.5 py-2.5 bg-slate-5/70 border border-slate-200 rounded-xl text-xs text-slate-600 focus:outline-none focus:bg-white focus:border-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">Filtro: Todos os fluxos</option>
            <option value="earning">📈 Receitas (Ganhos)</option>
            <option value="expense">💸 Despesas (Gastos)</option>
          </select>
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>

        {/* Filtro: Categoria */}
        <div className="relative">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-5/70 border border-slate-200 rounded-xl text-xs text-slate-600 focus:outline-none focus:bg-white focus:border-slate-300 appearance-none cursor-pointer"
          >
            <option value="all">Todas as categorias</option>
            {allCategories.filter(cat => cat !== 'all').map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>

        {/* Filtro: Ordenação */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full px-3.5 py-2.5 bg-slate-5/70 border border-slate-200 rounded-xl text-xs text-slate-600 focus:outline-none focus:bg-white focus:border-slate-300 appearance-none cursor-pointer"
          >
            <option value="date-desc">Recentes Primeiro</option>
            <option value="date-asc">Antigos Primeiro</option>
            <option value="amount-desc">Maior valor</option>
            <option value="amount-asc">Menor valor</option>
          </select>
          <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Lista de transações com scroll */}
      <div className="flex-1 overflow-y-auto max-h-[420px] pr-1 scrollbar-thin">
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400">
            <AlertCircle className="w-10 h-10 mb-2 text-slate-300 stroke-[1.5]" />
            <p className="text-sm font-medium">Nenhum lançamento corresponde à pesquisa.</p>
            <p className="text-xs text-slate-400 mt-1">Experimente remover filtros ou limpar a busca.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {filteredTransactions.map((t) => {
                const catColor = CATEGORY_COLORS[t.category] || CATEGORY_COLORS['Outros'];
                const isEarning = t.type === 'earning';

                return (
                  <motion.div
                    key={t.id}
                    id={`transaction-${t.id}`}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center justify-between p-4 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 hover:border-slate-200/80 rounded-2xl transition-all"
                  >
                    {/* Infos Principais */}
                    <div className="flex items-center gap-3">
                      {/* Ícone Indicador de tipo */}
                      <div className={`p-2.5 rounded-xl flex items-center justify-center ${
                        isEarning ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50/80 text-rose-600'
                      }`}>
                        {isEarning ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      </div>

                      {/* Descrições */}
                      <div>
                        <h4 className="text-sm font-medium text-slate-800 tracking-tight leading-tight mb-0.5">
                          {t.description}
                        </h4>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400">
                          <span className={`px-2 py-0.5 rounded font-medium ${catColor.bg}`}>
                            {t.category}
                          </span>
                          <span className="flex items-center gap-0.5 bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                            <CreditCard className="w-2.5 h-2.5" />
                            {t.account}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Direita: Valor, Data e Deletar */}
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className={`text-sm font-semibold block tracking-tight ${
                          isEarning ? 'text-emerald-700' : 'text-slate-800'
                        }`}>
                          {isEarning ? '+' : '-'} {formatValue(t.amount)}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium block">
                          {formatDate(t.date)}
                        </span>
                      </div>

                      {/* Lixeira */}
                      <button
                        onClick={() => onDeleteTransaction(t.id)}
                        className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                        title="Deletar transação"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
