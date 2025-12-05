import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Landmark, 
  Receipt, 
  PieChart, 
  ArrowRightLeft, 
  CalendarClock, 
  Wallet, 
  TrendingUp, 
  Trophy, 
  CreditCard, 
  BarChart4,
  Menu,
  X,
  LogOut,
  User,
  Activity
} from 'lucide-react';
import { SidebarItem } from '../types';
import { storageService } from '../services/storage';

const SIDEBAR_ITEMS: SidebarItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Accounts', path: '/accounts', icon: Landmark },
  { label: 'Transactions', path: '/transactions', icon: Receipt },
  { label: 'Budgets', path: '/budgets', icon: PieChart },
  { label: 'Cash Flow', path: '/cash-flow', icon: ArrowRightLeft },
  { label: 'Recurring', path: '/recurring', icon: CalendarClock },
  { label: 'Spending', path: '/spending', icon: Wallet },
  { label: 'Trends', path: '/trends', icon: TrendingUp },
  { label: 'Goals', path: '/goals', icon: Trophy },
  { label: 'Debts', path: '/debts', icon: CreditCard },
  { label: 'Net Worth', path: '/net-worth', icon: BarChart4 },
];

export const Layout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const user = storageService.getCurrentUser();
  const isOnline = storageService.isConnected();

  const handleLogout = () => {
    storageService.logout();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7]">
      {/* Top Header */}
      <header className="bg-[#333333] text-white">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between relative">
            
            {/* Left Section: Mobile Menu Toggle */}
            <div className="flex items-center justify-start flex-1">
                <button className="md:hidden text-white mr-4 focus:outline-none" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Center Section: Logo */}
            <div className="flex items-center justify-center flex-1 absolute left-1/2 transform -translate-x-1/2">
                <div className="flex items-center text-[#C4D600] font-bold text-2xl tracking-tighter">
                    <span className="text-4xl mr-1">FinDash</span>
                </div>
            </div>

            {/* Right Section: Logout */}
            <div className="flex items-center justify-end flex-1 gap-4">
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-300">
                    <User className="w-4 h-4" />
                    <span>{user.username}</span>
                </div>
                <button onClick={handleLogout} className="text-white hover:text-[#C4D600] transition" title="Logout">
                    <LogOut className="w-5 h-5" />
                </button>
            </div>
        </div>
      </header>

      {/* Layout Body */}
      <div className="flex flex-1 container mx-auto max-w-7xl md:px-4 py-6 gap-6 relative">
        
        {/* Sidebar */}
        <aside className={`
            bg-white w-64 flex-shrink-0 flex flex-col border-r border-gray-200 shadow-sm
            fixed md:static inset-y-0 left-0 z-20 transform transition-transform duration-200 ease-in-out
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
            {/* Mobile Header in Sidebar */}
            <div className="md:hidden p-4 border-b flex justify-between items-center bg-[#333333] text-white">
                <span className="font-bold text-xl">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)}><X /></button>
            </div>

            <nav className="flex-1 py-4 overflow-y-auto">
                <div className="px-4 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Overview</div>
                <ul className="space-y-1">
                    {SIDEBAR_ITEMS.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                        return (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) => `
                                        flex flex-col items-center justify-center py-3 px-2 text-center
                                        border-l-4 transition-colors duration-150
                                        ${isActive 
                                            ? 'border-[#00558F] text-[#00558F] bg-blue-50/50' 
                                            : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                                    `}
                                >
                                    <item.icon className={`w-6 h-6 mb-1 ${isActive ? 'stroke-2' : 'stroke-1.5'}`} />
                                    <span className="text-[10px] font-medium">{item.label}</span>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* System Status Footer */}
            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                <div className="flex items-center justify-center gap-2 text-[10px] uppercase font-bold tracking-wider">
                    <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></span>
                    <span className={isOnline ? 'text-green-700' : 'text-gray-500'}>
                        {isOnline ? 'System Online' : 'Offline Mode'}
                    </span>
                </div>
            </div>
        </aside>

        {/* Overlay for mobile */}
        {mobileMenuOpen && (
            <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
                onClick={() => setMobileMenuOpen(false)}
            />
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 bg-transparent flex flex-col">
            <div className="bg-white shadow-sm border border-gray-200 rounded-sm min-h-[600px] p-6">
                <Outlet />
            </div>
        </main>

      </div>
    </div>
  );
};