
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hospital, UserCircle, Menu, X } from 'lucide-react';

interface NavbarProps {
  onLoginClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Modules', href: '#features' },
    { name: 'Workflow', href: '#journey' },
    { name: 'Trust', href: '#governance' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 transition-all duration-300 px-4 md:px-8 py-4 ${
        scrolled ? 'glass-panel shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-4">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="bg-blue-700 text-white p-2.5 rounded-2xl shadow-lg shrink-0"
          >
            <Hospital size={24} />
          </motion.div>
          <div className="min-w-0">
            <h1 className="text-lg md:text-xl font-black text-slate-900 leading-none truncate tracking-tight">NILD CDPMS</h1>
            <p className="text-[9px] md:text-[11px] text-blue-700 font-black tracking-[0.2em] uppercase truncate mt-0.5">Kolkata • Institutional Gateway</p>
          </div>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10 text-xs font-black uppercase tracking-widest text-slate-500">
          {navLinks.map((link) => (
            <motion.a 
              key={link.name} 
              href={link.href} 
              whileHover={{ scale: 1.05, color: '#1d4ed8' }}
              className="transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-blue-700 transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLoginClick}
            className="hidden sm:flex bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest items-center gap-3 transition-all shadow-xl shadow-blue-700/10 shrink-0"
          >
            <UserCircle size={18} />
            Login
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-3 text-slate-900 bg-white shadow-sm rounded-2xl transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-2xl py-8 flex flex-col items-center gap-6 overflow-hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="w-full text-center py-3 text-slate-900 font-black uppercase tracking-widest text-sm hover:text-blue-700 transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.button 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => {
                onLoginClick();
                setIsMenuOpen(false);
              }}
              className="w-[85%] bg-blue-700 text-white py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-blue-700/30"
            >
              <UserCircle size={20} />
              Login
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
