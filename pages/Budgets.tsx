
import React, { useEffect, useState } from 'react';
import BudgetBubbleChart from '../components/BudgetBubbleChart';
import { storageService } from '../services/storage';
import { BudgetItem } from '../types';
import { ChevronRight } from 'lucide-react';

const Budgets: React.FC = () => {
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([]);

  useEffect(() => {
    setBudgetItems(storageService.getBudgets());
  }, []);

  const totalBudgeted = budgetItems.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
         <h1 className="text-2xl font-bold text-gray-900">Budgets</h1>
         <button className="text-blue-600 text-sm font-semibold flex items-center hover:underline">
            Details <ChevronRight className="w-4 h-4" />
         </button>
      </div>

      <div className="relative">
        <BudgetBubbleChart data={budgetItems} height={500} />
        
        {/* Absolute Summary Box similar to screenshot */}
        <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 bg-transparent">
            <div className="text-green-600 text-2xl font-bold">${totalBudgeted.toLocaleString()}</div>
            <div className="text-gray-600 text-sm">Left in Budgets</div>
        </div>
      </div>

      {/* Linked Accounts (Visual Filler) */}
      <div className="mt-12 border-t border-gray-200 pt-8">
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-800">Link Accounts</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline flex items-center">Connect <ChevronRight className="w-4 h-4" /></button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4">
            {['Wells Fargo', 'US Bank', 'Amex', 'Bank of America', 'Chase'].map((bank, i) => (
                <div key={i} className="w-24 h-24 rounded bg-gray-100 flex items-center justify-center flex-shrink-0 text-xs text-center p-2 text-gray-500 font-bold hover:bg-gray-200 cursor-pointer transition">
                    {bank}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Budgets;
