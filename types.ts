import { LucideIcon } from 'lucide-react';

export interface Transaction {
  id: string;
  date: string;
  payee: string;
  category: string;
  account: string;
  amount: number;
  type: 'debit' | 'credit';
  icon?: string;
}

export interface Account {
  id: string;
  name: string;
  number: string;
  balance: number;
  available?: number;
  type: 'Checking' | 'Savings' | 'Credit Card';
  institution?: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  amount: number;
  icon: any; // Using generic for icon component prop
}

export interface SpendingData {
  month: string;
  amount: number;
}

export interface RecurringItem {
  id: string;
  name: string;
  date: string; // ISO date or "Nov 24"
  amount: number;
  isIncome: boolean;
  icon?: string;
}

export interface SidebarItem {
  label: string;
  path: string;
  icon: LucideIcon;
}