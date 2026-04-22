import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, User, ShieldCheck, Eye } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('admin');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple local auth logic
    if (role === 'guest') {
      localStorage.setItem('user', JSON.stringify({ role: 'guest', name: 'Guest User' }));
      navigate('/admin');
    } else if (password === 'admin123') { // Mock admin password
      localStorage.setItem('user', JSON.stringify({ role: 'admin', name: 'Admin User' }));
      navigate('/admin');
    } else {
      alert('Invalid admin password! (Try admin123)');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary relative overflow-hidden px-4">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px] animate-pulse delay-1000" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-md w-full !p-10 relative z-10 shadow-2xl"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(251,191,36,0.4)]">
            <LogIn className="text-primary" size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Access Portal</h1>
          <p className="text-slate-500 text-sm">Select your role to enter the dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex gap-4 p-1 bg-white/5 rounded-xl">
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                role === 'admin' ? 'bg-accent text-primary shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck size={18} /> Admin
            </button>
            <button
              type="button"
              onClick={() => setRole('guest')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                role === 'guest' ? 'bg-accent text-primary shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye size={18} /> Guest
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
              {role === 'admin' ? 'Admin Password' : 'Guest Access'}
            </label>
            {role === 'admin' ? (
              <div className="relative group">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-accent transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/50 transition-all placeholder:text-slate-700"
                  required
                />
              </div>
            ) : (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3">
                <Eye className="text-emerald-400" size={20} />
                <p className="text-emerald-400 text-xs font-medium">Guest mode provides viewing access only. No password required.</p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-accent text-primary font-extrabold py-4 rounded-xl transition-all hover:bg-accent-hover hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_30px_rgba(251,191,36,0.3)] mt-4"
          >
            Enter Dashboard
          </button>
        </form>

        <div className="mt-8 text-center pt-8 border-t border-white/5">
          <p className="text-xs text-slate-600">
            &copy; 2026 Krishnagiri Dominators Team Management
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
