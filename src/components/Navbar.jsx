import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-primary/95 py-4 shadow-2xl backdrop-blur-md' : 'bg-primary/80 py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img src="/assets/logo.png" alt="Logo" className="h-10 drop-shadow-[0_0_5px_#fbbf24]" />
          <span className="font-heading font-extrabold text-2xl tracking-tighter text-white">DOMINATORS</span>
        </Link>
        <div className="hidden md:flex items-center gap-10">
          {['Home', 'About', 'Players', 'Stats'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-semibold uppercase tracking-widest text-slate-400 hover:text-accent transition-colors">
              {item}
            </a>
          ))}
          <Link to="/admin" className="bg-accent text-primary px-6 py-2 rounded-full font-bold hover:bg-accent-hover transition-all hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(251,191,36,0.3)]">
            Admin Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
