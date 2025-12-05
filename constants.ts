import { 
  CreditCard, 
  ShoppingBag, 
  Utensils, 
  Wine, 
  Zap, 
  Home, 
  Car,
  Smartphone,
  ShieldCheck,
  Coffee
} from 'lucide-react';
import { Account, Transaction, BudgetItem, RecurringItem, SpendingData } from './types';

export const ACCOUNTS: Account[] = [
  { id: '1', name: 'Checking', number: '*9028', balance: 35.67, available: 35.67, type: 'Checking' },
  { id: '2', name: 'High Yield Savings Account', number: '*3477', balance: 10000.02, available: 10000.02, type: 'Savings' },
  { id: '3', name: 'Savings', number: '*3901', balance: 318.44, available: 323.44, type: 'Savings' },
  { id: '4', name: 'Advantage', number: '*7354', balance: 0.00, available: 25000.00, type: 'Credit Card' },
  { id: '5', name: 'Amex EveryDay® Card', number: '*7001', balance: 514.22, available: 28385.78, type: 'Credit Card' },
  { id: '6', name: 'Citi Double Cash® Card-0697', number: '*0697', balance: 0.00, available: 7900.00, type: 'Credit Card' },
  { id: '7', name: 'Freedom 5k', number: '*4291', balance: 1298.34, available: 3701.66, type: 'Credit Card' },
];

export const TRANSACTIONS: Transaction[] = [
  { id: 't1', date: 'Nov 20', payee: 'American Express Credit Card', category: 'Credit Card Payment', account: 'High Yield Savings Account | 3477', amount: 228.00, type: 'debit', icon: 'amex' },
  { id: 't2', date: 'Nov 20', payee: 'Burger King', category: 'Fast Food', account: 'Amex EveryDay® Card | 7001', amount: 4.33, type: 'debit', icon: 'food' },
  { id: 't3', date: 'Nov 20', payee: 'Valley Stream Wine &valley', category: 'Alcohol & Bars', account: 'Amex EveryDay® Card | 7001', amount: 47.78, type: 'debit', icon: 'wine' },
  { id: 't4', date: 'Nov 19', payee: 'Payment', category: 'Credit Card Payment', account: 'Amex EveryDay® Card | 7001', amount: 316.32, type: 'credit', icon: 'amex' },
  { id: 't5', date: 'Nov 19', payee: 'Payment', category: 'Credit Card Payment', account: 'Amex EveryDay® Card | 7001', amount: 300.00, type: 'credit', icon: 'amex' },
  { id: 't6', date: 'Nov 19', payee: 'Payment', category: 'Credit Card Payment', account: 'Amex EveryDay® Card | 7001', amount: 228.00, type: 'credit', icon: 'amex' },
  { id: 't7', date: 'Nov 18', payee: 'Liquor Warehouse Valley', category: 'Alcohol & Bars', account: 'Amex EveryDay® Card | 7001', amount: 54.30, type: 'debit', icon: 'wine' },
  { id: 't8', date: 'Nov 17', payee: 'Discover Cona Prearrange', category: 'Income', account: 'High Yield Savings Account | 3477', amount: 100.00, type: 'credit', icon: 'discover' },
  { id: 't9', date: 'Nov 17', payee: 'Transfer From 9028', category: 'Transfer', account: 'Savings | 3901', amount: 300.00, type: 'credit', icon: 'jovia' },
  { id: 't10', date: 'Nov 17', payee: 'Transfer To 3901', category: 'Transfer', account: 'Checking | 9028', amount: 300.00, type: 'debit', icon: 'jovia' },
  { id: 't11', date: 'Nov 15', payee: 'Google One', category: 'Electronics & Software', account: 'Amex EveryDay® Card | 7001', amount: 2.17, type: 'debit', icon: 'google' },
];

export const BUDGET_ITEMS: BudgetItem[] = [
  { id: 'b1', category: 'Shopping', amount: 1582, icon: ShoppingBag },
  { id: 'b2', category: 'Dining', amount: 850, icon: Utensils },
  { id: 'b3', category: 'Utilities', amount: 450, icon: Zap },
  { id: 'b4', category: 'Rent', amount: 2200, icon: Home },
  { id: 'b5', category: 'Transport', amount: 300, icon: Car },
  { id: 'b6', category: 'Entertainment', amount: 200, icon: Wine },
  { id: 'b7', category: 'Coffee', amount: 80, icon: Coffee },
];

export const RECURRING_ITEMS: RecurringItem[] = [
  { id: 'r1', name: 'Public Service Enterprise Group', date: 'Nov 24', amount: 218.00, isIncome: false },
  { id: 'r2', name: 'Credit Interest Income', date: 'Dec 1', amount: 0.01, isIncome: true, icon: 'jovia' },
  { id: 'r3', name: 'Interest Payment', date: 'Dec 1', amount: 28.02, isIncome: true, icon: 'amex' },
  { id: 'r4', name: 'Visible', date: 'Dec 7', amount: 15.00, isIncome: false, icon: 'visible' },
  { id: 'r5', name: 'Google One', date: 'Dec 15', amount: 2.17, isIncome: false, icon: 'google' },
];

export const SPENDING_TRENDS: SpendingData[] = [
  { month: 'Jun', amount: 0 },
  { month: 'Jul', amount: 0 },
  { month: 'Aug', amount: 0 },
  { month: 'Sep', amount: 0 },
  { month: 'Oct', amount: 0 },
  { month: 'Nov', amount: 0 },
];