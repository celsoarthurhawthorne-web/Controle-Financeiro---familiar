/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, ToggleLeft, ToggleRight, DollarSign, Calendar, Tag, CreditCard } from 'lucide-react';
import { EARNING_CATEGORIES, EXPENSE_CATEGORIES, ACCOUNTS } from '../constants';
import { Transaction, TransactionType } from '../types';

interface BudgetFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export default function BudgetForm({ onAddTransaction }: BudgetFormProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  });
  const [account, setAccount] = useState(ACCOUNTS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === 'earning' ? EARNING_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação robusta
    const newErrors: Record<string, string> = {};
    
    if (!description.trim()) {
      newErrors.description = 'A descrição é obrigatória';
    } else if (description.length > 50) {
      newErrors.description = 'A descrição deve ter no máximo 50 caracteres';
    }

    const parsedAmount = parseFloat(amount.replace(',', '.'));
    if (!amount.trim() || isNaN(parsedAmount) || parsedAmount <= 0) {
      newErrors.amount = 'Insira um valor válido maior que 0';
    }

    if (!date) {
      newErrors.date = 'Selecione uma data';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Sucesso, enviar transação
    onAddTransaction({
      description: description.trim(),
      amount: parsedAmount,
      type,
      category,
      date,
      account
    });

    // Limpar campos
    setDescription('');
    setAmount('');
    setErrors({});
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs">
      <h2 className="text-lg font-semibold text-slate-800 mb-5 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
        Novo Lançamento
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Toggle para tipo de transação (Receita vs Despesa) */}
        <div className="flex gap-2 p-1 bg-slate-50 border border-slate-100 rounded-2xl">
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            className={`flex-1 py-2.5 text-center text-sm font-medium rounded-xl transition-all ${
              type === 'expense'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            💸 Despesa (Saída)
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('earning')}
            className={`flex-1 py-2.5 text-center text-sm font-medium rounded-xl transition-all ${
              type === 'earning'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            📈 Receita (Ganho)
          </button>
        </div>

        {/* Input Descrição */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Descrição do lançamento
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Ex: Supermercado, Salário extra, Gasolina..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`w-full px-4 py-3 bg-slate-50/70 border rounded-2xl text-sm focus:outline-none focus:bg-white transition-all ${
                errors.description 
                  ? 'border-red-400 focus:border-red-500 ring-1 ring-red-400' 
                  : 'border-slate-200 focus:border-blue-500'
              }`}
            />
          </div>
          {errors.description && (
            <p className="text-xs text-red-500 mt-1 pl-1">{errors.description}</p>
          )}
        </div>

        {/* Linha dupla: Valor e Data */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Valor (R$)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">R$</span>
              <input
                type="text"
                placeholder="0,00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`w-full pl-9 pr-4 py-3 bg-slate-50/70 border rounded-2xl text-sm font-medium focus:outline-none focus:bg-white transition-all ${
                  errors.amount 
                    ? 'border-red-400 focus:border-red-500 ring-1 ring-red-400' 
                    : 'border-slate-200 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.amount && (
              <p className="text-xs text-red-500 mt-1 pl-1">{errors.amount}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Data do lançamento
            </label>
            <div className="relative">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`w-full px-4 py-3 bg-slate-50/70 border rounded-2xl text-sm text-slate-700 focus:outline-none focus:bg-white transition-all ${
                  errors.date 
                    ? 'border-red-400 focus:border-red-500 ring-1 ring-red-400' 
                    : 'border-slate-200 focus:border-blue-500'
                }`}
              />
            </div>
            {errors.date && (
              <p className="text-xs text-red-500 mt-1 pl-1">{errors.date}</p>
            )}
          </div>
        </div>

        {/* Linha dupla: Categoria e Conta */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Categoria
            </label>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm text-slate-700 focus:outline-none focus:bg-white focus:border-blue-500 transition-all appearance-none cursor-pointer"
              >
                {type === 'earning'
                  ? EARNING_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))
                  : EXPENSE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <Tag className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Conta de Origem/Uso
            </label>
            <div className="relative">
              <select
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                className="w-full px-3.5 py-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm text-slate-700 focus:outline-none focus:bg-white focus:border-blue-500 transition-all appearance-none cursor-pointer"
              >
                {ACCOUNTS.map((acc) => (
                  <option key={acc} value={acc}>
                    {acc}
                  </option>
                ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <CreditCard className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Botão de envio */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className={`w-full mt-4 py-3.5 text-center text-sm font-semibold rounded-2xl text-white shadow-md flex items-center justify-center gap-2 transition-all ${
            type === 'expense'
              ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-200'
              : 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200'
          }`}
        >
          <Plus className="w-4 h-4 text-white" />
          Registrar Lançamento
        </motion.button>
      </form>
    </div>
  );
}
