
import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { SPENDING_TRENDS } from '../constants';
import { ChevronRight } from 'lucide-react';

const Spending: React.FC = () => {
  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-xl font-bold text-gray-900">Spending Overview</h1>
                <p className="text-sm text-gray-500">Transaction Trends by Category</p>
            </div>
            <button className="text-blue-600 text-sm font-medium flex items-center hover:underline">
                View Trends <ChevronRight className="w-4 h-4" />
            </button>
        </div>

        <div className="mb-4 flex items-center gap-2 text-sm text-gray-600">
            <span className="w-3 h-3 bg-blue-500 block"></span> Spending <span className="ml-4 font-bold">0</span>
        </div>
        
        <div className="h-[400px] w-full mt-8" style={{ minWidth: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SPENDING_TRENDS}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis 
                        dataKey="month" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6b7280', fontSize: 12 }} 
                        dy={10}
                    />
                    <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6b7280', fontSize: 12 }} 
                        tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip 
                        formatter={(value: number) => [`$${value}`, 'Spending']}
                        contentStyle={{ borderRadius: '4px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="#3b82f6" 
                        strokeWidth={2} 
                        dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} 
                        activeDot={{ r: 6 }} 
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
  );
};

export default Spending;
