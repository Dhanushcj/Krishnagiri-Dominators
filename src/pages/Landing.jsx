import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/hero-bg.png" alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-6xl md:text-8xl mb-6 leading-tight">
              DOMINATE THE <span className="text-accent block">CRICKET FIELD</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 leading-relaxed">
              Welcome to the home of Krishnagiri Dominators. We don't just play the game; we define it. Join us on our journey to glory.
            </p>
            <div className="flex gap-6">
              <a href="#players" className="btn-primary inline-block">Meet the Team</a>
              <a href="#stats" className="btn-outline inline-block">Season Stats</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-card grid md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h2 className="text-4xl text-accent mb-6">OUR LEGACY</h2>
              <p className="text-lg text-slate-400 mb-8">
                Founded in Krishnagiri, the Dominators have risen through the ranks to become a powerhouse in local cricket. Our philosophy is simple: discipline, dedication, and dominance.
              </p>
              <div className="flex gap-12">
                {[
                  { val: '50+', label: 'Wins' },
                  { val: '12', label: 'Trophies' },
                  { val: '100%', label: 'Passion' }
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-bold text-white">{stat.val}</div>
                    <div className="text-accent text-sm font-semibold uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="/assets/hero-bg.png" alt="Legacy" className="rounded-2xl grayscale brightness-75 hover:grayscale-0 transition-all duration-500" />
              <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl -m-4 z-[-1]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Players Section */}
      <section id="players" className="py-32 bg-primary-light/30">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl mb-16">KEY <span className="text-accent">DOMINATORS</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Arun Kumar', role: 'Captain / All-Rounder', img: '/assets/captain.png', stats: { runs: '1,250', wickets: '45' } },
              { name: 'Karthik S.', role: 'Opening Batsman', img: '/assets/hero-bg.png', stats: { runs: '890', sr: '142.5' } },
              { name: 'Suresh Raina', role: 'Lead Bowler', img: '/assets/captain.png', stats: { wickets: '68', econ: '6.2' } }
            ].map((player, idx) => (
              <motion.div 
                key={player.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="glass-card"
              >
                <img src={player.img} alt={player.name} className="w-full h-80 object-cover rounded-xl mb-6 grayscale hover:grayscale-0 transition-all duration-500" />
                <h3 className="text-2xl text-white mb-1">{player.name}</h3>
                <p className="text-accent font-semibold mb-6 uppercase text-sm">{player.role}</p>
                <div className="flex justify-around border-t border-white/10 pt-6">
                  {Object.entries(player.stats).map(([k, v]) => (
                    <div key={k}>
                      <div className="text-xl font-bold text-white">{v}</div>
                      <div className="text-xs text-slate-500 uppercase">{k}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">&copy; 2026 Krishnagiri Dominators. All Rights Reserved.</p>
          <div className="flex gap-8">
            {['Instagram', 'Twitter', 'Facebook'].map(s => (
              <a key={s} href="#" className="text-slate-500 hover:text-accent transition-colors text-sm">{s}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
