import { useState, useEffect } from 'react';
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
  ArrowLeft,
  ShieldCheck,
  Eye,
  Lock,
  Calendar,
  LayoutGrid,
  X,
  Clock,
  MapPin,
  TrendingUp,
  Award
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Admin = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('home');
  const [showModal, setShowModal] = useState(null);

  // --- CORE DATA STATE ---
  const [players, setPlayers] = useState([
    { id: 1, name: 'Arun Kumar', role: 'Captain / All-rounder', matches: '45' },
    { id: 2, name: 'Karthik S.', role: 'Batsman', matches: '38' },
    { id: 3, name: 'Vimal Raj', role: 'Bowler', matches: '12' },
    { id: 4, name: 'Suresh R.', role: 'Batsman', matches: '22' },
    { id: 5, name: 'Dinesh K.', role: 'Wicket Keeper', matches: '15' },
    { id: 6, name: 'Manoj P.', role: 'All-rounder', matches: '30' },
  ]);

  const [teams, setTeams] = useState([
    { id: 1, name: 'Dominators Senior', players: '15', category: 'Senior' },
    { id: 2, name: 'Salem Warriors', players: '12', category: 'Open' },
    { id: 3, name: 'Krishnagiri Lions', players: '14', category: 'Local' }
  ]);

  const [matches, setMatches] = useState([
    { opponent: 'Krishnagiri Lions', date: 'April 25, 2026', time: '10:00 AM', venue: 'KPL Stadium', type: 'League Match' }
  ]);

  const [tournaments, setTournaments] = useState([
    { name: 'KPL Season 5', teams: '12', prize: '₹50,000', status: 'Active' }
  ]);

  // --- LIVE MATCH WIZARD STATE ---
  const [matchStep, setMatchStep] = useState(0); // 0: None, 1: Setup, 2: Squads, 3: Toss, 4: Scoring
  const [matchConfig, setMatchConfig] = useState({
    teamA: null,
    teamB: null,
    overs: 5,
    squadA: [],
    squadB: [],
    tossWinner: null,
    decision: null,
    venue: '',
    score: { runs: 0, wickets: 0, balls: 0, target: null, currentInnings: 1, history: [] }
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const isGuest = user.role === 'guest';

  // --- HANDLERS ---
  const handleScore = (runs, isWicket = false) => {
    setMatchConfig(prev => {
      const newScore = { ...prev.score };
      if (isWicket) {
        newScore.wickets += 1;
      } else {
        newScore.runs += runs;
      }
      newScore.balls += 1;
      newScore.history = [...newScore.history, isWicket ? 'W' : runs];
      
      const totalBalls = (prev.overs || 1) * 6;
      if (newScore.balls >= totalBalls || newScore.wickets >= (prev.squadA.length || 11) - 1) {
        if (newScore.currentInnings === 1) {
          alert(`Innings 1 Finished! Target: ${newScore.runs + 1}`);
          return {
            ...prev,
            score: { runs: 0, wickets: 0, balls: 0, target: newScore.runs + 1, currentInnings: 2, history: [] }
          };
        } else {
          const result = newScore.runs >= prev.score.target ? 'Batting Team Won' : 'Bowling Team Won';
          alert(`Match Over! ${result}`);
          setMatchStep(0);
        }
      }
      return { ...prev, score: newScore };
    });
  };

  const menuItems = [
    { id: 'home', label: 'Home Overview', icon: Home },
    { id: 'players', label: 'All Players', icon: Users },
    { id: 'matches', label: 'Matches', icon: Calendar },
    { id: 'tournaments', label: 'Tournaments', icon: Trophy },
    { id: 'teams', label: 'Teams', icon: LayoutGrid },
    { id: 'statistics', label: 'Team Statistics', icon: BarChart3 },
    { id: 'records', label: 'All Records', icon: History },
  ];

  const renderScorer = () => {
    const { score, overs, teamA, teamB, tossWinner, decision } = matchConfig;
    const teamAName = teamA?.name || 'Team A';
    const teamBName = teamB?.name || 'Team B';
    const battingTeam = (tossWinner === teamAName && decision === 'bat') || (tossWinner === teamBName && decision === 'bowl') ? teamAName : teamBName;
    const bowlingTeam = battingTeam === teamAName ? teamBName : teamAName;

    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center bg-accent/10 p-6 rounded-2xl border border-accent/20">
          <div>
            <p className="text-accent text-xs font-bold uppercase tracking-widest mb-1">Live Match</p>
            <h2 className="text-2xl font-bold">{battingTeam} vs {bowlingTeam}</h2>
          </div>
          <div className="text-right">
            <p className="text-slate-500 text-xs">Innings {score.currentInnings}</p>
            {score.target && <p className="text-accent font-bold">Target: {score.target}</p>}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card flex flex-col items-center justify-center !p-12 text-center">
            <p className="text-slate-500 uppercase text-sm mb-4">Current Score</p>
            <h1 className="text-8xl font-black mb-4">
              {score.runs}<span className="text-accent">/</span>{score.wickets}
            </h1>
            <p className="text-2xl text-slate-400">
              Overs: {Math.floor(score.balls / 6)}.{score.balls % 6} <span className="text-sm">({overs})</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[0, 1, 2, 3, 4, 6].map(r => (
              <button key={r} onClick={() => handleScore(r)} className="glass-card hover:bg-accent hover:text-primary transition-all text-2xl font-bold !p-8">{r === 0 ? 'DOT' : r}</button>
            ))}
            <button onClick={() => handleScore(0, true)} className="glass-card bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500 hover:text-white transition-all text-2xl font-bold !p-8">WICKET</button>
            <button onClick={() => setMatchStep(0)} className="glass-card bg-white/5 text-slate-500 hover:text-white transition-all text-sm font-bold !p-8">QUIT</button>
          </div>
        </div>

        <div className="glass-card">
          <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Recent Balls</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {score.history.slice(-12).map((b, i) => (
              <div key={i} className={`min-w-[40px] h-10 rounded-full flex items-center justify-center font-bold text-sm ${b === 'W' ? 'bg-red-500' : b === 6 || b === 4 ? 'bg-accent text-primary' : 'bg-white/10'}`}>{b}</div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderMatchWizard = () => {
    switch (matchStep) {
      case 1: // Setup
        return (
          <div className="max-w-2xl mx-auto space-y-8">
            <h1 className="text-4xl text-center">Match <span className="text-accent">Setup</span></h1>
            <div className="glass-card space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Team A</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-accent"
                    onChange={(e) => setMatchConfig({...matchConfig, teamA: teams.find(t => t.id === parseInt(e.target.value))})}
                  >
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Team B</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-accent"
                    onChange={(e) => setMatchConfig({...matchConfig, teamB: teams.find(t => t.id === parseInt(e.target.value))})}
                  >
                    <option value="">Select Team</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Overs</label>
                <input 
                  type="number" placeholder="Enter total overs" 
                  className="w-full bg-white/5 border border-white/10 p-4 rounded-xl"
                  onChange={(e) => setMatchConfig({...matchConfig, overs: parseInt(e.target.value)})}
                />
              </div>
              <button disabled={!matchConfig.teamA || !matchConfig.teamB} onClick={() => setMatchStep(2)} className="w-full btn-primary disabled:opacity-50">Next: Select Squads</button>
            </div>
          </div>
        );
      case 2: // Squads
        return (
          <div className="space-y-8">
            <h1 className="text-4xl text-center">Select <span className="text-accent">Squads</span></h1>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card">
                <h3 className="text-xl mb-4 text-accent">{matchConfig.teamA?.name}</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-4 custom-scrollbar">
                  {players.map(p => (
                    <label key={p.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10">
                      <input 
                        type="checkbox" className="w-5 h-5 accent-accent"
                        onChange={(e) => {
                          const newSquad = e.target.checked ? [...matchConfig.squadA, p] : matchConfig.squadA.filter(x => x.id !== p.id);
                          setMatchConfig({...matchConfig, squadA: newSquad});
                        }}
                      />
                      <span>{p.name} <span className="text-xs text-slate-500">({p.role})</span></span>
                    </label>
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-500">Selected: {matchConfig.squadA.length}</p>
              </div>
              <div className="glass-card">
                <h3 className="text-xl mb-4 text-accent">{matchConfig.teamB?.name}</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-4 custom-scrollbar">
                  {players.map(p => (
                    <label key={p.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10">
                      <input 
                        type="checkbox" className="w-5 h-5 accent-accent"
                        onChange={(e) => {
                          const newSquad = e.target.checked ? [...matchConfig.squadB, p] : matchConfig.squadB.filter(x => x.id !== p.id);
                          setMatchConfig({...matchConfig, squadB: newSquad});
                        }}
                      />
                      <span>{p.name} <span className="text-xs text-slate-500">({p.role})</span></span>
                    </label>
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-500">Selected: {matchConfig.squadB.length}</p>
              </div>
            </div>
            <div className="flex justify-center">
              <button 
                disabled={matchConfig.squadA.length !== matchConfig.squadB.length || matchConfig.squadA.length === 0}
                onClick={() => setMatchStep(3)}
                className="btn-primary min-w-[200px] disabled:opacity-50"
              >
                {matchConfig.squadA.length !== matchConfig.squadB.length ? 'Squads must be equal' : 'Next: Toss'}
              </button>
            </div>
          </div>
        );
      case 3: // Toss
        return (
          <div className="max-w-xl mx-auto text-center space-y-12">
            <h1 className="text-4xl italic">TIME FOR THE <span className="text-accent">TOSS!</span></h1>
            {!matchConfig.tossWinner ? (
              <div className="flex gap-8 justify-center">
                {[matchConfig.teamA, matchConfig.teamB].map(t => (
                  <button key={t?.id} onClick={() => setMatchConfig({...matchConfig, tossWinner: t?.name})} className="glass-card hover:border-accent group w-48 h-48 flex flex-col items-center justify-center gap-4">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><Trophy className="text-accent" /></div>
                    <span className="font-bold">{t?.name}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="glass-card space-y-8 py-12">
                <h2 className="text-2xl font-bold text-accent">{matchConfig.tossWinner} Won the Toss!</h2>
                <div className="flex gap-6 justify-center">
                  <button onClick={() => setMatchConfig({...matchConfig, decision: 'bat'})} className={`px-8 py-3 rounded-full font-bold border-2 transition-all ${matchConfig.decision === 'bat' ? 'bg-accent text-primary border-accent' : 'border-white/10 text-white hover:border-accent'}`}>BATTING FIRST</button>
                  <button onClick={() => setMatchConfig({...matchConfig, decision: 'bowl'})} className={`px-8 py-3 rounded-full font-bold border-2 transition-all ${matchConfig.decision === 'bowl' ? 'bg-accent text-primary border-accent' : 'border-white/10 text-white hover:border-accent'}`}>BOWLING FIRST</button>
                </div>
                {matchConfig.decision && <button onClick={() => setMatchStep(4)} className="btn-primary block mx-auto">Start Match</button>}
              </div>
            )}
          </div>
        );
      case 4: return renderScorer();
      default: return null;
    }
  };

  const renderMainContent = () => {
    if (matchStep > 0) return renderMatchWizard();
    switch (activeTab) {
      case 'home':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <h1 className="text-4xl">Dashboard <span className="text-accent">Overview</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total Players', val: players.length, color: 'text-white' },
                { label: 'Matches Played', val: '48', color: 'text-white' },
                { label: 'Total Wins', val: '18', color: 'text-emerald-400' },
                { label: 'Win Rate', val: '72%', color: 'text-accent' },
              ].map((s) => (
                <div key={s.label} className="glass-card !p-6">
                  <p className="text-slate-500 text-sm mb-1">{s.label}</p>
                  <h2 className={`text-3xl font-bold ${s.color}`}>{s.val}</h2>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'players':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl">All <span className="text-accent">Players</span></h1>
              {!isGuest && <button onClick={() => setShowModal('player')} className="bg-accent text-primary px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-accent-hover"><Plus size={20} /> Add Player</button>}
            </div>
            <div className="glass-card !p-0 overflow-hidden">
               <table className="w-full text-left">
                <thead className="bg-white/5">
                  <tr>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Player Name</th>
                    <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Role</th>
                    {!isGuest && <th className="p-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {players.map((p, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-semibold">{p.name}</td>
                      <td className="p-4 text-slate-400">{p.role}</td>
                      {!isGuest && <td className="p-4 text-right"><button className="text-accent hover:text-accent-hover"><Edit2 size={16} /></button></td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'matches':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl">Match <span className="text-accent">Center</span></h1>
              {!isGuest && <button onClick={() => setMatchStep(1)} className="bg-accent text-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-accent-hover shadow-lg"><Calendar size={20} /> New Live Match</button>}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {matches.map((m, i) => (
                <div key={i} className="glass-card flex gap-6 items-center">
                  <div className="bg-white/5 p-4 rounded-xl text-center min-w-[80px]">
                    <p className="text-accent font-bold text-lg">{m.date.split(' ')[1]?.replace(',', '')}</p>
                    <p className="text-xs text-slate-500 uppercase">{m.date.split(' ')[0]}</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl mb-1">vs {m.opponent}</h3>
                    <p className="text-slate-500 text-sm flex items-center gap-2"><MapPin size={14} /> {m.venue}</p>
                  </div>
                  <button className="btn-outline !px-4 !py-2 text-xs">Details</button>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'teams':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl">Our <span className="text-accent">Teams</span></h1>
              {!isGuest && <button onClick={() => setShowModal('team')} className="bg-accent text-primary px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-accent-hover"><Plus size={20} /> Create Team</button>}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {teams.map((t, i) => (
                <div key={i} className="glass-card flex justify-between items-center">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-accent"><LayoutGrid size={32} /></div>
                    <div>
                      <h3 className="text-2xl text-white mb-1">{t.name}</h3>
                      <p className="text-slate-500 text-sm">{t.category} Squad • {t.players} Players</p>
                    </div>
                  </div>
                  <button className="btn-outline !px-4 !py-2 text-xs">Manage</button>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'tournaments':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl">Tournament <span className="text-accent">Portal</span></h1>
              {!isGuest && <button onClick={() => setShowModal('tournament')} className="bg-accent text-primary px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-accent-hover"><Plus size={20} /> Create Tournament</button>}
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {tournaments.map((t, i) => (
                <div key={i} className="glass-card text-center">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-4"><Trophy size={24} /></div>
                  <h3 className="text-xl mb-2">{t.name}</h3>
                  <p className="text-xs text-slate-500 uppercase mb-4">{t.teams} Teams • {t.prize}</p>
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-400">{t.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'statistics':
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <h1 className="text-4xl">Performance <span className="text-accent">Stats</span></h1>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card"><TrendingUp size={24} className="text-emerald-400 mb-4" /><h3 className="text-slate-500 text-sm uppercase mb-2">Team Runs</h3><h2 className="text-4xl font-bold">12,450</h2></div>
              <div className="glass-card"><Award size={24} className="text-accent mb-4" /><h3 className="text-slate-500 text-sm uppercase mb-2">Wickets Taken</h3><h2 className="text-4xl font-bold">482</h2></div>
              <div className="glass-card"><ShieldCheck size={24} className="text-blue-400 mb-4" /><h3 className="text-slate-500 text-sm uppercase mb-2">Win Rate</h3><h2 className="text-4xl font-bold">72%</h2></div>
            </div>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-primary">
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/80 backdrop-blur-sm p-4">
            <div className="glass-card w-full max-w-lg relative !p-10 shadow-2xl border-accent/20">
              <button onClick={() => setShowModal(null)} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"><X size={24} /></button>
              <h2 className="text-2xl mb-8 flex items-center gap-3"><div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center"><Plus size={20} className="text-accent" /></div>New {showModal.charAt(0).toUpperCase() + showModal.slice(1)}</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.target);
                if (showModal === 'player') setPlayers([...players, { id: Date.now(), name: fd.get('name'), role: fd.get('role'), matches: '0' }]);
                if (showModal === 'team') setTeams([...teams, { id: Date.now(), name: fd.get('name'), category: fd.get('category'), players: '0' }]);
                if (showModal === 'tournament') setTournaments([...tournaments, { name: fd.get('name'), teams: fd.get('teams'), prize: fd.get('prize'), status: 'Upcoming' }]);
                setShowModal(null);
              }} className="space-y-6">
                <input name="name" placeholder="Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl focus:outline-none focus:border-accent" required />
                {showModal === 'player' && <input name="role" placeholder="Role (e.g. Batsman)" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl" required />}
                {showModal === 'team' && <input name="category" placeholder="Category" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl" required />}
                {showModal === 'tournament' && (
                  <>
                    <input name="teams" placeholder="Teams Count" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl" required />
                    <input name="prize" placeholder="Prize Pool" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl" required />
                  </>
                )}
                <button type="submit" className="w-full btn-primary !py-4">Create</button>
              </form>
            </div>
          </div>
        )}
      </AnimatePresence>

      <aside className="w-72 bg-primary-light border-r border-white/5 p-8 fixed h-full flex flex-col z-50 shadow-2xl">
        <Link to="/" className="flex items-center gap-3 mb-12 group"><ArrowLeft size={16} className="text-slate-500 group-hover:text-accent transition-colors" /><span className="font-heading font-extrabold text-xl text-white tracking-tighter">DOMINATORS</span></Link>
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setMatchStep(0); }} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${activeTab === item.id && matchStep === 0 ? 'bg-accent/10 text-accent shadow-[inset_0_0_0_1px_rgba(251,191,36,0.2)]' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}><item.icon size={20} /><span className="font-semibold text-sm">{item.label}</span></button>
          ))}
        </nav>
        <button onClick={handleLogout} className="mt-8 flex items-center gap-4 px-4 py-3 text-slate-500 hover:text-red-400 transition-colors pt-8 border-t border-white/5"><LogOut size={20} /><span className="font-semibold text-sm">Logout</span></button>
      </aside>

      <main className="ml-72 flex-1 p-12 relative min-h-screen">
        <header className="flex justify-between items-center mb-12">
          <div className="relative w-96"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} /><input type="text" placeholder="Search..." className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-accent transition-colors" /></div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-xs text-slate-500 uppercase tracking-widest">{user.role}</p>
            </div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${isGuest ? 'bg-white/10 text-slate-400' : 'bg-accent text-primary'}`}>{isGuest ? <Eye size={20} /> : <ShieldCheck size={20} />}</div>
          </div>
        </header>
        <AnimatePresence mode="wait"><motion.div key={activeTab + matchStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>{renderMainContent()}</motion.div></AnimatePresence>
      </main>
    </div>
  );
};

export default Admin;
