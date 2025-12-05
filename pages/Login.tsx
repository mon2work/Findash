import React, { useState } from 'react';
import { storageService } from '../services/storage';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username) return;

    setIsLoading(true);
    const success = await storageService.login(username);
    setIsLoading(false);

    if (success) {
      navigate('/');
    } else {
      alert("Login failed. Please check backend connection.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F5F7] p-4">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#C4D600] tracking-tighter mb-2">FinDash</h1>
            <p className="text-gray-500">Secure Financial Dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#C4D600] transition"
              placeholder="Enter your username (e.g. Demo User)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
            />
            <p className="text-xs text-gray-400 mt-2">Try "Demo User" for existing data or any new name to create an account.</p>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#333333] text-white py-3 rounded font-bold hover:bg-black transition flex items-center justify-center gap-2"
          >
            {isLoading ? 'Logging in...' : 'Sign In'}
            {!isLoading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
