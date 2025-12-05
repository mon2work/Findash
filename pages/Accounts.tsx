
import React, { useEffect, useState } from 'react';
import { Plus, Settings, Filter } from 'lucide-react';
import { storageService } from '../services/storage';
import { Account } from '../types';

const AccountRow: React.FC<{ account: Account }> = ({ account }) => (
  <div className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors px-2">
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-md flex items-center justify-center text-white font-bold
          ${account.name.includes('Jovia') || account.type === 'Checking' || account.type === 'Savings' ? 'bg-[#C4D600]' : 
            account.name.includes('Amex') ? 'bg-blue-600' : 
            account.name.includes('Citi') ? 'bg-blue-400' :
            account.name.includes('Kohl') ? 'bg-purple-700' :
            account.name.includes('Freedom') ? 'bg-blue-800' : 'bg-gray-400'}
      `}>
        {account.name.includes('Checking') ? 'J' : 
         account.name.includes('Savings') && !account.name.includes('High') ? 'J' : 
         account.name.substring(0,2).toUpperCase()}
      </div>
      <div>
        <div className="font-semibold text-gray-900 text-sm">{account.name} {account.number}</div>
        <div className="text-xs text-gray-500">
          {account.type === 'Credit Card' ? 'Current balance' : 'Available balance'}
        </div>
        {account.type !== 'Credit Card' && <div className="text-[10px] text-gray-400">Current balance</div>}
      </div>
    </div>
    <div className="text-right">
      <div className="font-bold text-gray-900 text-sm">
          {account.balance === 0 && account.type !== 'Credit Card' ? '$0.00' : `$${account.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
      </div>
      {account.available && (
           <div className="text-xs text-gray-500">
               {account.type === 'Credit Card' ? `$${account.available.toLocaleString()} available` : `$${account.balance.toLocaleString()}`}
           </div>
      )}
    </div>
  </div>
);

const Accounts: React.FC = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);

  useEffect(() => {
    setAccounts(storageService.getAccounts());
  }, []);

  // Group accounts by type
  const groupedAccounts = accounts.reduce((acc, account) => {
    const type = account.type === 'Checking' ? 'Checking' :
                 account.type === 'Savings' ? 'Savings' : 'Credit Card';
    if (!acc[type]) acc[type] = [];
    acc[type].push(account);
    return acc;
  }, {} as Record<string, Account[]>);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Accounts</h1>
        <div className="flex items-center gap-4">
            <button className="text-blue-600 hover:text-blue-800"><Filter className="w-5 h-5" /></button>
            <button className="text-blue-600 font-medium text-sm flex items-center hover:underline"><Plus className="w-4 h-4 mr-1" /> Add</button>
            <button className="text-blue-600 font-medium text-sm flex items-center hover:underline"><Settings className="w-4 h-4 mr-1" /> Manage</button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Checking Section */}
        {groupedAccounts['Checking'] && (
            <div className="bg-white">
                <div className="flex justify-between items-center mb-2 border-b border-gray-200 pb-2">
                    <h3 className="text-sm font-bold text-gray-800">Checking</h3>
                    <span className="text-sm font-bold text-gray-900">
                        ${groupedAccounts['Checking'].reduce((sum, a) => sum + a.balance, 0).toLocaleString()}
                    </span>
                </div>
                <div>
                    {groupedAccounts['Checking'].map(acc => <AccountRow key={acc.id} account={acc} />)}
                </div>
            </div>
        )}

        {/* Savings Section */}
        {groupedAccounts['Savings'] && (
            <div className="bg-white">
                <div className="flex justify-between items-center mb-2 border-b border-gray-200 pb-2">
                    <h3 className="text-sm font-bold text-gray-800">Savings</h3>
                    <span className="text-sm font-bold text-gray-900">
                        ${groupedAccounts['Savings'].reduce((sum, a) => sum + a.balance, 0).toLocaleString()}
                    </span>
                </div>
                <div>
                    {groupedAccounts['Savings'].map(acc => <AccountRow key={acc.id} account={acc} />)}
                </div>
            </div>
        )}

        {/* Credit Cards Section */}
        {groupedAccounts['Credit Card'] && (
            <div className="bg-white">
                <div className="flex justify-between items-center mb-2 border-b border-gray-200 pb-2">
                    <h3 className="text-sm font-bold text-gray-800">Credit Card</h3>
                    <span className="text-sm font-bold text-gray-900">
                        ${groupedAccounts['Credit Card'].reduce((sum, a) => sum + a.balance, 0).toLocaleString()}
                    </span>
                </div>
                <div>
                    {groupedAccounts['Credit Card'].map(acc => <AccountRow key={acc.id} account={acc} />)}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Accounts;
