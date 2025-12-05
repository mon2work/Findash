
import React, { useState, useEffect } from 'react';
import { storageService } from '../services/storage';
import { Filter, ExternalLink, Plus, Search, ChevronLeft, ChevronRight, ArrowDown, X } from 'lucide-react';
import { Transaction } from '../types';

const Transactions: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newPayee, setNewPayee] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newType, setNewType] = useState<'debit' | 'credit'>('debit');

  const fetchTransactions = () => {
    setTransactions(storageService.getTransactions());
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPayee || !newAmount) return;

    const newTx: Transaction = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      payee: newPayee,
      category: newCategory || 'General',
      account: 'Checking | 9028',
      amount: parseFloat(newAmount),
      type: newType,
      icon: 'generic'
    };

    storageService.addTransaction(newTx);
    fetchTransactions();
    
    // Reset and Close
    setNewPayee('');
    setNewAmount('');
    setNewCategory('');
    setIsModalOpen(false);
  };

  const filteredTransactions = transactions.filter(t => 
    t.payee.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
       <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
        <div className="flex items-center gap-4 text-blue-600">
            <button><Filter className="w-5 h-5" /></button>
            <button className="flex items-center text-sm font-medium hover:underline"><ExternalLink className="w-4 h-4 mr-1" /> Export CSV</button>
            <button onClick={() => setIsModalOpen(true)} className="flex items-center text-sm font-medium hover:underline"><Plus className="w-4 h-4 mr-1" /> Add Transaction</button>
        </div>
      </div>

      {/* Date Navigation */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center border border-blue-200 rounded text-blue-600 bg-blue-50">
            <button className="p-2 hover:bg-blue-100"><ChevronLeft className="w-4 h-4" /></button>
            <div className="px-4 py-2 font-medium text-sm flex items-center gap-2">
                <span className="w-4 h-4" /> 
                November 2025
            </div>
            <button className="p-2 hover:bg-blue-100"><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by date, payee, category, amount, account, memo, or tag" 
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
      </div>

      {/* Table Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 py-3 border-b border-gray-200 text-xs font-bold text-black uppercase tracking-wide">
         <div className="col-span-2 flex items-center gap-1 cursor-pointer">Date <ArrowDown className="w-3 h-3" /></div>
         <div className="col-span-4">Payee</div>
         <div className="col-span-2">Category</div>
         <div className="col-span-3">Account</div>
         <div className="col-span-1 text-right">Amount</div>
      </div>

      {/* Table Body */}
      <div className="space-y-0">
         {filteredTransactions.map((t) => (
             <div key={t.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-4 border-b border-gray-100 items-center hover:bg-gray-50">
                 <div className="col-span-12 md:col-span-2 text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-300 rounded-full md:hidden inline-block"></span>
                    {t.date}
                 </div>
                 
                 <div className="col-span-12 md:col-span-4 flex items-center gap-3">
                    <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center text-white text-[10px] font-bold
                        ${t.icon === 'amex' ? 'bg-blue-600' : 
                          t.icon === 'food' ? 'bg-orange-600' :
                          t.icon === 'wine' ? 'bg-purple-500' :
                          t.icon === 'discover' ? 'bg-orange-500' :
                          t.icon === 'google' ? 'bg-blue-500' : 'bg-gray-400'}
                    `}>
                        {t.payee.substring(0,2).toUpperCase()}
                    </div>
                    <span className="text-sm text-gray-900 font-medium truncate">{t.payee}</span>
                 </div>

                 <div className="col-span-6 md:col-span-2 text-sm text-gray-600 truncate">
                    {t.category}
                 </div>

                 <div className="col-span-6 md:col-span-3 text-xs text-gray-500 truncate">
                    {t.account}
                 </div>

                 <div className={`col-span-12 md:col-span-1 text-right text-sm font-medium ${t.type === 'credit' ? 'text-green-600' : 'text-gray-900'}`}>
                    {t.type === 'credit' ? '+' : ''}${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                 </div>
             </div>
         ))}
         {filteredTransactions.length === 0 && (
            <div className="py-8 text-center text-gray-500 text-sm">No transactions found.</div>
         )}
      </div>

      {/* Simple Add Transaction Modal */}
      {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded shadow-lg max-w-md w-full p-6">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-lg">Add New Transaction</h3>
                      <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5" /></button>
                  </div>
                  <form onSubmit={handleAddTransaction} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Payee / Merchant</label>
                          <input 
                            type="text" 
                            className="w-full border p-2 rounded" 
                            value={newPayee} 
                            onChange={e => setNewPayee(e.target.value)} 
                            required
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
                          <input 
                            type="number" 
                            step="0.01"
                            className="w-full border p-2 rounded" 
                            value={newAmount} 
                            onChange={e => setNewAmount(e.target.value)} 
                            required
                          />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                          <input 
                            type="text" 
                            className="w-full border p-2 rounded" 
                            value={newCategory} 
                            onChange={e => setNewCategory(e.target.value)} 
                          />
                      </div>
                      <div className="flex gap-4">
                          <label className="flex items-center gap-2">
                              <input type="radio" checked={newType === 'debit'} onChange={() => setNewType('debit')} /> Expense
                          </label>
                          <label className="flex items-center gap-2">
                              <input type="radio" checked={newType === 'credit'} onChange={() => setNewType('credit')} /> Income
                          </label>
                      </div>
                      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Transaction</button>
                  </form>
              </div>
          </div>
      )}
    </div>
  );
};

export default Transactions;
