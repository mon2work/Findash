import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Spending from './pages/Spending';
import Login from './pages/Login';
import MustacheLoader from './components/MustacheLoader';
import { storageService } from './services/storage';

const Placeholder = ({ title }: { title: string }) => (
  <div className="p-8 text-center text-gray-500">
    <h2 className="text-2xl font-semibold mb-2">{title}</h2>
    <p>This module is currently under development.</p>
  </div>
);

// Protected Route Wrapper
const ProtectedRoute = ({ children }: React.PropsWithChildren) => {
  if (!storageService.isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      await storageService.init();
      setIsLoading(false);
    };
    initApp();
  }, []);

  if (isLoading) {
    return <MustacheLoader />;
  }

  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="budgets" element={<Budgets />} />
          <Route path="spending" element={<Spending />} />
          <Route path="cash-flow" element={<Placeholder title="Cash Flow" />} />
          <Route path="recurring" element={<Placeholder title="Recurring Transactions" />} />
          <Route path="trends" element={<Placeholder title="Trends" />} />
          <Route path="goals" element={<Placeholder title="Financial Goals" />} />
          <Route path="debts" element={<Placeholder title="Debt Management" />} />
          <Route path="net-worth" element={<Placeholder title="Net Worth" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;