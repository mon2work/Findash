import { ACCOUNTS, TRANSACTIONS, BUDGET_ITEMS, RECURRING_ITEMS, SPENDING_TRENDS } from '../constants';
import { Account, Transaction, BudgetItem, RecurringItem, SpendingData } from '../types';

const STORAGE_KEY = 'jovia_financial_db_v1';
const USER_KEY = 'jovia_user_v1';
const API_URL = 'http://localhost:3001/api';

interface AppData {
  accounts: Account[];
  transactions: Transaction[];
  budgetItems: BudgetItem[];
  recurringItems: RecurringItem[];
  spendingTrends: SpendingData[];
}

const INITIAL_DATA: AppData = {
  accounts: ACCOUNTS,
  transactions: TRANSACTIONS,
  budgetItems: BUDGET_ITEMS,
  recurringItems: RECURRING_ITEMS,
  spendingTrends: SPENDING_TRENDS,
};

let shouldUseBackend = false;
let inMemoryData: AppData = INITIAL_DATA;
let currentUserId: string | null = null;
let currentUsername: string | null = null;

export const storageService = {
  
  init: async (): Promise<void> => {
    // Restore User Session
    const storedUser = localStorage.getItem(USER_KEY);
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      currentUserId = parsed.id;
      currentUsername = parsed.username;
    }

    // Try connecting to Backend
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000); 
      
      const res = await fetch(`${API_URL}/data`, { 
        signal: controller.signal,
        headers: currentUserId ? { 'X-User-ID': currentUserId } : {}
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        inMemoryData = data;
        shouldUseBackend = true;
        console.log("🟢 Connected to Docker Backend as User:", currentUserId || 'Guest');
        return;
      }
    } catch (e) {
      console.log("🟡 Backend not detected, falling back to LocalStorage");
    }

    // Fallback
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      inMemoryData = JSON.parse(stored);
    } else {
      inMemoryData = INITIAL_DATA;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    }
    
    await new Promise(resolve => setTimeout(resolve, 1500));
  },

  // --- Auth Methods ---
  isLoggedIn: () => !!currentUserId,
  
  isConnected: () => shouldUseBackend,

  getCurrentUser: () => ({ id: currentUserId, username: currentUsername }),

  login: async (username: string): Promise<boolean> => {
    if (shouldUseBackend) {
      try {
        const res = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username })
        });
        if (res.ok) {
          const data = await res.json();
          currentUserId = data.user.id.toString();
          currentUsername = data.user.username;
          localStorage.setItem(USER_KEY, JSON.stringify({ id: currentUserId, username: currentUsername }));
          
          // Refresh data for new user
          await storageService.init(); 
          return true;
        }
      } catch (e) {
        console.error("Login Error", e);
        return false;
      }
    }
    
    // LocalStorage Fallback (Mock Login)
    currentUserId = 'local-user';
    currentUsername = username;
    localStorage.setItem(USER_KEY, JSON.stringify({ id: currentUserId, username: currentUsername }));
    return true;
  },

  logout: () => {
    currentUserId = null;
    currentUsername = null;
    localStorage.removeItem(USER_KEY);
    window.location.reload();
  },

  // --- Data Methods ---
  getData: (): AppData => inMemoryData,

  getTransactions: (): Transaction[] => inMemoryData.transactions,

  addTransaction: async (transaction: Transaction): Promise<void> => {
    inMemoryData.transactions = [transaction, ...inMemoryData.transactions];

    const accountIndex = inMemoryData.accounts.findIndex(a => a.name === transaction.account.split(' | ')[0]);
    if (accountIndex >= 0) {
        const acc = inMemoryData.accounts[accountIndex];
        if (transaction.type === 'debit') {
            acc.balance -= transaction.amount;
        } else {
            acc.balance += transaction.amount;
        }
    }

    if (shouldUseBackend) {
      try {
        await fetch(`${API_URL}/transactions`, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'X-User-ID': currentUserId || '1'
          },
          body: JSON.stringify(transaction)
        });
      } catch (e) {
        console.error("Failed to sync transaction to backend");
      }
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inMemoryData));
    }
  },

  getAccounts: (): Account[] => inMemoryData.accounts,

  getBudgets: (): BudgetItem[] => inMemoryData.budgetItems,
  
  getRecurring: (): RecurringItem[] => inMemoryData.recurringItems
};