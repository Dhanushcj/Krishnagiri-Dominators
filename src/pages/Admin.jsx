import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Users, 
  Trophy, 
  History, 
  BarChart3, 
  LogOut, 
  Search, 
  Plus, 
  Edit2, 
  ArrowLeft 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('home');

  const menuItems = [
    { id: 'home', label: 'Home Overview', icon: Home },
    { id: 'players', label: 'All Players', icon: Users },
    { id: 'teams', label: 'Tournament Teams', icon: Trophy },
    { id: 'records', label: 'All Records', icon: History },
    { id: 'statistics', label: 'Team Statistics', icon: BarChart3 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <h1 className="text-4xl">Dashboard <span className="text-accent">Overview</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Players', val: '22', color: 'text-white' },
                { label: 'Active Tournaments', val: '3', color: 'text-white' },
                { label: 'Total Wins', val: '18', color: 'text-emerald-400' },
                { label: 'Current Rank', val: '#1', color: 'text-accent' },
              ].map((s) => (
                <div key={s.label} className="glass-card !p-6">
                  <p className="text-slate-500 text-sm mb-1">{s.label}</p>
                  <h2 className={`text-3xl font-bold ${s.color}`}>{s.val}</h2>
                </div>
              ))}
            </div>
            
            <div className="glass-card overflow-hidden !p-0">
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-xl">Recent Activity</h3>
                <button className="text-accent text-sm hover:underline">View All</button>
              </div>
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr className="text-left">
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Activity</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Target</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { act: 'Score Updated', target: 'vs Krishnagiri Lions', status: 'Completed', date: '2 Hours ago', color: 'bg-emerald-500/20 text-emerald-400' },
                    { act: 'Player Registered', target: 'Vimal Raj', status: 'Pending', date: '5 Hours ago', color: 'bg-amber-500/20 text-amber-400' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-sm font-medium">{row.act}</td>
                      <td className="p-4 text-sm text-slate-400">{row.target}</td>
                      <td className="p-4 text-xs">
                        <span className={`px-2 py-1 rounded-full font-bold uppercase tracking-tighter ${row.color}`}>{row.status}</span>
                      </td>
                      <td className="p-4 text-sm text-slate-500">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'players':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl">All <span className="text-accent">Players</span></h1>
              <button className="bg-accent text-primary px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-accent-hover">
                <Plus size={20} /> Add Player
              </button>
            </div>
            <div className="glass-card !p-0 overflow-hidden">
               <table className="w-full">
                <thead className="bg-white/5">
                  <tr className="text-left">
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Player Name</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Matches</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { name: 'Arun Kumar', role: 'Captain / All-rounder', matches: '45' },
                    { name: 'Karthik S.', role: 'Batsman', matches: '38' },
                    { name: 'Vimal Raj', role: 'Bowler', matches: '12' },
                  ].map((p, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-semibold">{p.name}</td>
                      <td className="p-4 text-slate-400">{p.role}</td>
                      <td className="p-4 text-slate-400">{p.matches}</td>
                      <td className="p-4">
                        <button className="text-accent hover:text-accent-hover"><Edit2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'teams':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-4xl mb-8">Tournament <span className="text-accent">Teams</span></h1>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: 'KPL Season 5', squad: 'Primary Squad (15 Players)', status: 'Active', color: 'text-emerald-400' },
                { name: 'District Trophy', squad: 'Reserve Squad (12 Players)', status: 'Upcoming', color: 'text-amber-400' }
              ].map((t) => (
                <div key={t.name} className="glass-card">
                  <h3 className="text-2xl text-accent mb-1">{t.name}</h3>
                  <p className="text-slate-500 text-sm mb-6">{t.squad}</p>
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-bold uppercase ${t.color}`}>{t.status}</span>
                    <button className="text-white text-sm border-b border-white/10 hover:border-accent">View Squad</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-500">
            <BarChart3 size={64} className="mb-4 opacity-20" />
            <p>Section under development</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-primary">
      {/* Sidebar */}
      <aside className="w-72 bg-primary-light border-r border-white/5 p-8 fixed h-full flex flex-col">
        <Link to="/" className="flex items-center gap-3 mb-12 group">
          <ArrowLeft size={16} className="text-slate-500 group-hover:text-accent transition-colors" />
          <span className="font-heading font-extrabold text-xl text-white tracking-tighter">DOMINATORS</span>
        </Link>
        
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                ? 'bg-accent/10 text-accent shadow-[inset_0_0_0_1px_rgba(251,191,36,0.2)]' 
                : 'text-slate-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={20} />
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="mt-auto flex items-center gap-4 px-4 py-3 text-slate-500 hover:text-red-400 transition-colors">
          <LogOut size={20} />
          <span className="font-semibold text-sm">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 p-12">
        <header className="flex justify-between items-center mb-12">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search records, players..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center font-bold">A</div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Admin;
