
import React, { useState, useMemo, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { ChevronRight, Plus, Info, ChevronLeft } from 'lucide-react';
import { storageService } from '../services/storage';
import { Link } from 'react-router-dom';
import { Account, RecurringItem } from '../types';

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Dashboard: React.FC = () => {
  // --- State ---
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [recurringItems, setRecurringItems] = useState<RecurringItem[]>([]);
  const [spendViewMode, setSpendViewMode] = useState<'spending' | 'income'>('spending');
  const [calendarDate, setCalendarDate] = useState(new Date(2025, 10, 1)); // Default to Nov 2025

  // --- Data Fetching ---
  useEffect(() => {
    setAccounts(storageService.getAccounts());
    setRecurringItems(storageService.getRecurring());
  }, []);

  // --- Cash Flow Logic ---
  const cashAccountsTotal = accounts
    .filter(a => a.type === 'Checking' || a.type === 'Savings')
    .reduce((acc, curr) => acc + curr.balance, 0);
  
  const expensesDue = 218.00; // Derived for demo
  const remainingCash = cashAccountsTotal - expensesDue;

  // --- Spend vs Income Logic (Mocked Data for Chart as user didn't request full chart engine rewrite) ---
  const SPENDING_DATA = [
    { name: 'Shopping', value: 1582, color: '#3B82F6' },
    { name: 'Dining', value: 850, color: '#EF4444' },
    { name: 'Utilities', value: 450, color: '#F59E0B' },
    { name: 'Rent', value: 2200, color: '#8B5CF6' },
  ];

  const INCOME_DATA = [
    { name: 'Paycheck', value: 4200, color: '#10B981' },
    { name: 'Interest', value: 28.03, color: '#34D399' },
  ];

  const activeChartData = spendViewMode === 'spending' ? SPENDING_DATA : INCOME_DATA;
  const activeTotal = activeChartData.reduce((acc, curr) => acc + curr.value, 0);

  // --- Calendar Logic ---
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
  };

  const calendarGrid = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const startDay = getFirstDayOfMonth(year, month);
    
    const days = [];
    // Padding
    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }
    // Days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [calendarDate]);

  // Check for events on a specific day
  const getEventsForDay = (day: number) => {
    if (!day) return [];
    const currentMonthShort = SHORT_MONTHS[calendarDate.getMonth()];
    const dateStr = `${currentMonthShort} ${day}`;
    return recurringItems.filter(item => item.date === dateStr);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Good afternoon!</h1>
           <p className="text-gray-500 text-sm">Here's your monthly financial overview.</p>
        </div>
        <div className="flex gap-4 items-center">
             <button className="text-blue-600 font-medium flex items-center text-sm hover:underline">
                <Plus className="w-4 h-4 mr-1" /> Add Accounts
             </button>
             <button className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
             </button>
        </div>
      </div>

      {/* Cash Flow Widget */}
      <div className="border border-gray-200 rounded-sm p-0 overflow-hidden bg-white shadow-sm">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-bold text-gray-800 flex items-center gap-2">Cash Flow</h2>
            <Link to="/cash-flow" className="text-blue-600 text-xs font-semibold flex items-center hover:underline">
                View details <ChevronRight className="w-3 h-3" />
            </Link>
        </div>
        <div className="p-6">
            <p className="text-sm text-gray-500 mb-6">Based on your current balances and expenses here's how much cash you have until your next paycheck.</p>
            
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 text-center lg:text-left">
                
                <div className="flex-1">
                    <div className="text-3xl font-bold text-gray-900">${cashAccountsTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                    <div className="text-xs text-gray-500 mt-1">Cash accounts ({accounts.filter(a => a.type === 'Checking' || a.type === 'Savings').length})</div>
                </div>
                
                <div className="text-2xl text-gray-300 font-light hidden lg:block px-4">—</div>
                <div className="w-full h-px bg-gray-200 lg:hidden"></div>

                <div className="flex-1">
                    <div className="text-3xl font-bold text-gray-900">${expensesDue.toFixed(2)}</div>
                    <div className="text-xs text-gray-500 mt-1">Expenses due (1)</div>
                </div>
                
                <div className="text-2xl text-gray-300 font-light hidden lg:block px-4">=</div>
                <div className="w-full h-px bg-gray-200 lg:hidden"></div>

                <div className="flex-1">
                    <div className="text-3xl font-bold text-gray-900 text-blue-600">${remainingCash.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                    <div className="text-xs text-gray-500 mt-1 flex items-center justify-center lg:justify-start gap-1">
                        Remaining cash <Info className="w-3 h-3 text-blue-500 cursor-pointer" />
                    </div>
                </div>
                
                <div className="h-16 w-px bg-gray-200 hidden lg:block mx-8"></div>
                <div className="w-full h-px bg-gray-200 lg:hidden"></div>

                <div className="flex-1 lg:text-right">
                    <div className="text-3xl font-bold text-gray-900">7 days</div>
                    <div className="text-xs text-gray-500 mt-1">Until next paycheck</div>
                </div>
            </div>
        </div>
      </div>

      {/* Spend vs Income Widget */}
      <div className="border border-gray-200 rounded-sm bg-white shadow-sm">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-bold text-gray-800">Spend vs Income</h2>
            <Link to="/spending" className="text-blue-600 text-xs font-semibold flex items-center hover:underline">
                Details <ChevronRight className="w-3 h-3" />
            </Link>
        </div>
        <div className="p-6">
            <div className="flex justify-start text-sm mb-6 border-b border-gray-200">
                 <button 
                    onClick={() => setSpendViewMode('spending')}
                    className={`pb-3 px-4 -mb-[1px] font-medium transition-colors ${spendViewMode === 'spending' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                    Spending <span className={`block text-xs font-normal mt-1 ${spendViewMode === 'spending' ? 'text-gray-800' : 'text-gray-400'}`}>${SPENDING_DATA.reduce((a,b)=>a+b.value,0).toLocaleString()}</span>
                 </button>
                 <button 
                    onClick={() => setSpendViewMode('income')}
                    className={`pb-3 px-4 -mb-[1px] font-medium transition-colors ${spendViewMode === 'income' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                 >
                    Income <span className={`block text-xs font-normal mt-1 ${spendViewMode === 'income' ? 'text-gray-800' : 'text-gray-400'}`}>${INCOME_DATA.reduce((a,b)=>a+b.value,0).toLocaleString()}</span>
                 </button>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
                {/* 
                  Using fixed width/height PieChart instead of ResponsiveContainer here.
                  The parent div has fixed dimensions (w-48 h-48 = 192px), so ResponsiveContainer 
                  is redundant and sometimes causes width(-1) warnings during initial render.
                */}
                <div className="relative w-48 h-48 flex-shrink-0 flex items-center justify-center">
                    <PieChart width={192} height={192}>
                        <Pie
                            data={activeChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                        >
                        {activeChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                    </PieChart>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-xl font-bold text-gray-800">${activeTotal.toLocaleString()}</span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wide">Total {spendViewMode}</span>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <h4 className="text-sm font-bold text-gray-700 mb-3">Breakdown</h4>
                    <div className="space-y-3">
                        {activeChartData.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                                    <span className="text-gray-600">{item.name}</span>
                                </div>
                                <span className="font-semibold text-gray-900">${item.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Recurring Transactions Widget */}
      <div className="border border-gray-200 rounded-sm bg-white shadow-sm">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
             <div className="flex flex-col">
                <h2 className="font-bold text-gray-800">Recurring Transactions</h2>
                <span className="text-xs text-gray-500">Projected expenses and income</span>
             </div>
             <Link to="/recurring" className="text-blue-600 text-xs font-semibold flex items-center hover:underline">
                View All <ChevronRight className="w-3 h-3" />
            </Link>
        </div>
        <div className="p-6 flex flex-col md:flex-row gap-8">
            {/* Functional Calendar */}
            <div className="w-full md:w-1/3">
                 <div className="flex justify-between items-center mb-4">
                     <span className="font-bold text-sm text-gray-900">
                        {MONTH_NAMES[calendarDate.getMonth()]} {calendarDate.getFullYear()}
                     </span>
                     <div className="flex gap-2">
                        <button onClick={handlePrevMonth} className="p-1 rounded hover:bg-gray-100 text-gray-500"><ChevronLeft className="w-4 h-4" /></button>
                        <button onClick={handleNextMonth} className="p-1 rounded hover:bg-gray-100 text-gray-500"><ChevronRight className="w-4 h-4" /></button>
                     </div>
                 </div>
                 <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 mb-2 font-medium">
                     <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                 </div>
                 <div className="grid grid-cols-7 gap-1 text-center text-xs">
                     {calendarGrid.map((day, i) => {
                         if (!day) return <div key={i} className="py-2"></div>;
                         
                         const events = getEventsForDay(day);
                         const hasIncome = events.some(e => e.isIncome);
                         const hasExpense = events.some(e => !e.isIncome);
                         
                         let dayClass = "py-2 relative flex items-center justify-center rounded-full hover:bg-gray-50 cursor-pointer transition-colors";
                         let content = <span className="text-gray-700">{day}</span>;

                         if (hasIncome && hasExpense) {
                             dayClass += " font-bold";
                             content = (
                                <div className="relative">
                                    <span className="relative z-10 text-white font-bold">{day}</span>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-gradient-to-br from-green-500 to-blue-500 rounded-full -z-0"></div>
                                </div>
                             );
                         } else if (hasIncome) {
                            dayClass += " font-bold";
                            content = (
                               <div className="w-7 h-7 flex items-center justify-center bg-green-500 text-white rounded-full mx-auto shadow-sm">
                                   {day}
                               </div>
                            );
                         } else if (hasExpense) {
                             dayClass += " font-bold";
                              content = (
                                <div className="flex flex-col items-center">
                                    <span className="text-gray-900 underline decoration-blue-500 decoration-2 underline-offset-2">{day}</span>
                                </div>
                             );
                         }

                         return (
                             <div key={i} className={dayClass}>
                                 {content}
                             </div>
                         );
                     })}
                 </div>
                 <div className="mt-6 flex items-center justify-center gap-4 text-[10px] text-gray-500 border-t border-gray-100 pt-4">
                     <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Expense</span>
                     <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500"></span> Income</span>
                 </div>
            </div>

            {/* Upcoming Activity List */}
            <div className="w-full md:w-2/3 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-6">
                <h3 className="text-sm font-bold text-gray-800 mb-4">Upcoming Activity</h3>
                <div className="space-y-4">
                    {recurringItems.map((item) => (
                        <div key={item.id} className="flex justify-between items-start py-2 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors px-2 rounded">
                             <div className="flex gap-3">
                                <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${item.icon ? 'bg-white border shadow-sm' : 'bg-orange-100'}`}>
                                    {item.icon === 'jovia' ? <span className="font-bold text-green-600 text-xs">Jo</span> : 
                                     item.icon === 'amex' ? <span className="font-bold text-blue-600 text-xs">Am</span> :
                                     item.icon === 'google' ? <span className="font-bold text-blue-500 text-xs">G</span> :
                                     item.icon === 'visible' ? <span className="font-bold text-blue-700 text-xs">v</span> :
                                     <div className="w-4 h-4 bg-orange-400 rounded-full" />}
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</div>
                                    <div className="text-xs text-gray-500 flex items-center gap-1">
                                        {item.isIncome ? <div className="w-2 h-2 rounded-full bg-green-500"></div> : <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                                        Upcoming on {item.date}
                                    </div>
                                </div>
                             </div>
                             <div className={`text-sm font-bold whitespace-nowrap ${item.isIncome ? 'text-green-600' : 'text-gray-900'}`}>
                                {item.isIncome ? '+' : ''}${item.amount.toFixed(2)}
                             </div>
                        </div>
                    ))}
                    {recurringItems.length === 0 && <p className="text-sm text-gray-400 italic">No recurring transactions found.</p>}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
